---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f0039f59ccbfbae98390c3a5413869ced6982d9e1108426c2261930ec3eaf9f3
title: 设置活动日志
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/activity_log_setup.md
canonical_url: https://help.tableau.com/current/online/zh-cn/activity_log_setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c5ee9f87bcd8a7c4bb8e03c402fca4f21c391119ab6c5070643787b5b5b62ca1
description: Configuration steps for setting up the Activity Log.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# 设置活动日志

> [!TIP]
> 
> **重要信息：**在 2026 年 3 月 16 日到 3 月 31 日之间，Tableau Cloud 中的活动日志功能已迁移到 Hyperforce。有关所需策略更新和新文件夹结构的详细信息，请参见[关于 Hyperforce 迁移](#hyperforce-migration)。

活动日志包含您的 Tableau 部署的详细事件，您可以将其用于合规性、监控和审核。您必须完成以下步骤才能使用活动日志。

## 先决条件

为了使用活动日志，您必须具有以下所有各项：

- 包含 Advanced Management 的 Tableau Cloud
- Amazon Web Services (AWS) 帐户
- 用于接收数据的 Amazon Simple Storage Service (S3) 存储桶
    
    - 在设置过程中，您将创建一个 Amazon S3 存储桶。Amazon S3 目前是唯一受支持的直接云存储同步集成选项。
    - 您必须在托管 Tableau Cloud 站点中的同一 AWS 区域中创建 Amazon S3 存储桶。有关数据位置的详细信息，请参见[云中的安全性](https://help.tableau.com/current/online/zh-cn/to_security.htm#data-location)和[用于数据提供程序授权的 IP 地址](https://help.tableau.com/current/online/zh-cn/to_keep_data_fresh.htm#safelist)。
        
        **重要信息：**作为 Tableau Cloud 向 Hyperforce 迁移的一部分，欧洲 - 爱尔兰区域的 Pod 已迁移至欧洲 - 德国区域。如果您的站点位于欧洲 - 爱尔兰 pod，则需要重新配置活动日志以使用新区域欧洲 - 德国中的 AWS S3 存储桶。有关详细信息，请参见下面的[欧洲 - 爱尔兰 Pod 上站点的 AWS 区域变更](#hyperforce)。
- 您在设置期间创建的 Amazon S3 存储桶的 AWS Key Management Service (KMS) 单一区域密钥。

## 关于 Hyperforce 迁移

2026 年 3 月，活动日志功能迁移到 Hyperforce，以增强合规性并改善安全性、隐私性和区域可用性。此基础设施更改将活动日志迁移至区域架构，这需要使用特定于区域的 IAM 角色进行日志交付。

### 策略要求

S3、密钥管理服务和 VPC 策略需要特定于托管您的站点的区域的 IAM 角色和 ID。这些特定于区域的 Hyperforce 值取代了之前的 Tableau IAM 角色 (`arn:aws:iam::061095916136:role/prod-replication-rule-role`) 和 ID (`AROAQ4OMZWJUBZG3DRFW5`)。使用[按区域划分的角色映射](#role-mapping-by-region)表查找适合您站点的正确值。

有关迁移的详细信息，请参见 Salesforce 帮助中的[由于 Hyperforce 迁移而对 Tableau Cloud 活动日志造成的更改](https://help.salesforce.com/s/articleView?id=005232922&type=1)。

### 文件夹结构

迁移到 Hyperforce 将 S3 存储桶中事件文件的组织更新为基于事件处理日期和小时的分层结构。

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 20%;"><col style="width: 40%;"><col style="width: 40%;"></colgroup><tbody><tr><td></td><th>迁移前</th><th>迁移后</th></tr><tr><th>存储模式</th><td><code>eventCategory={}/ts={}/FILE</code></td><td><code>y={}/m={}/d={}/h={}/eventType={}/FILE</code></td></tr><tr><th>示例 S3 路径</th><td><code>eventCategory=security/ts=20250802T064500Z/part-0-32708-online</code></td><td><code>y=2025/m=08/d=02/h=06/eventType=activity_log_settings_change/ActivityLog-88974c0f-d35a-4743-bd55-7fccce1d54a7-0-346425.txt</code></td></tr></tbody></table>

### 事件属性

Hyperforce 上记录的活动日志事件包含 `eventProcessedTime` 属性。此属性表示事件在活动日志中可用时的大致时间戳。有关详细信息，请参见[活动日志站点事件类型参考](https://help.tableau.com/current/online/zh-cn/activity_log_schema.htm)。

## 步骤 1.创建 AWS 帐户

如果您还没有 Amazon Web Services (AWS) 帐户，您可以在 AWS 网站上[注册一个 AWS 帐户](https://portal.aws.amazon.com/billing/signup?nc2=h_ct&src=header_signup&redirect_url=https%3A%2F%2Faws.amazon.com%2Fregistration-confirmation#/start/email)。

## 步骤 2.创建 Amazon S3 存储桶并设置权限

1. 创建一个 Amazon S3 存储桶来接收您的日志数据。有关详细信息，请参见 AWS 网站上的[创建存储桶](https://docs.aws.amazon.com/AmazonS3/latest/userguide/create-bucket-overview.html)。
2. 使用以下设置配置 Amazon S3 存储桶：
    
    1. 在“Object Ownership”（对象所有权）下，选择“ACLs disabled”（ACL 已禁用）（推荐）。这可确保存储桶拥有者是写入其中的所有对象的拥有者。
    2. 在“Bucket Versioning”（存储桶版本控制）下，选择“Enable”（启用）。必须启用存储桶版本控制才能复制对象。
    3. 在“Default encryption”（默认加密）下，选择“Enable”（启用）。
    4. 选择“AWS Key Management Service (SSE-KMS)”。
    5. 选择“Enter AWS KMS key ARN”（输入 AWS KMS 密钥 ARN）。
    6. 单击出现的“Create key”（创建密钥）按钮以创建新的 AWS Key Management Service (KMS) 密钥。
        
        **注意：**不支持 KMS 多区域密钥。
    7. 选择“Symmetric Key”（对称密钥）类型和“Encrypt and decrypt Key usage”（加密和解密密钥使用）。
    8. 使用别名为密钥命名，然后一直单击，直到显示“Review”（查看）页面。
    9. 将此语句添加到密钥策略的“Statement list”（语句列表）中。使用[按区域划分的角色映射](#role-mapping-by-region)表查找特定于区域的角色，然后替换 `HYPERFORCE-IAM-ROLE`。
        
        {
            "Sid": "AllowTableauS3ReplicationSourceRoleToUseTheKey",
            "Effect": "Allow",
            "Principal": {
                "AWS": \[
                    "HYPERFORCE-IAM-ROLE"
                \]
            },
            "Action": \[
                "kms:GenerateDataKey",
                "kms:Encrypt"
            \],
            "Resource": "\*"
        }
        
        **注意：**此语句允许 Hyperforce IAM 角色加密放置在 Amazon S3 存储桶中的对象。有关详细信息，请参见 AWS 网站上的[使用具有 AWS KMS 密钥的服务器端加密 (SSE-KMS)](https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html)。
        
        - “kms:GenerateDataKey”用于生成数据密钥以加密对象副本。
        - “kms:Encrypt”用于加密在目标 S3 存储桶中创建的对象副本。
        - “Resource”: “\*”仅将 KMS 密钥的权限授予复制角色，不允许角色提升其权限。
    10. 单击“Finish”（完成）创建 KMS 密钥。
    11. 单击“Create bucket”（创建存储桶）创建 Amazon S3 存储桶。
3. 更新 Amazon S3 存储桶策略的权限。

1. 打开 Amazon S3 存储桶，并单击“Permissions”（权限）选项卡。
2. 找到“Bucket policy”（存储桶策略）部分，然后单击“Edit”（编辑）。
3. 将此语句添加到存储桶策略的“Statement list”（语句列表）中。
    
    - 将 `S3-BUCKET-NAME` 替换为存储桶的名称。
    - 使用[按区域划分的角色映射](#role-mapping-by-region)表查找特定于区域的角色，然后替换 `HYPERFORCE-IAM-ROLE`。
    
    {
        "Sid": "TableauS3ReplicationRoleAccess",
        "Effect": "Allow",
        "Principal": {
            "AWS": \[
                "HYPERFORCE-IAM-ROLE"
            \]
        },
        "Action": \[
            "s3:ReplicateObject",
            "s3:ReplicateDelete"
        \],
        "Resource": \[
            "arn:aws:s3:::S3-BUCKET-NAME",
            "arn:aws:s3:::S3-BUCKET-NAME/\*"
        \]
    }
    
    **注意：**此语句允许 Hyperforce IAM 角色将对象复制到存储桶中。有关详细信息，请参见 AWS 网站上的[在源存储桶和目标存储桶由不同 AWS 帐户拥有时授予权限](https://docs.aws.amazon.com/AmazonS3/latest/userguide/setting-repl-config-perm-overview.html#setting-repl-config-crossacct)。
    
    - 使用“\*”和“<path> /\*”授予对指定存储桶中的所有前缀和存储桶中路径的访问权限。
    - “s3:ReplicateObject”和“s3:ReplicateDelete”权限是成功复制对象和删除标记所需的最低权限。
4. 可选。如果您的目标存储桶具有限制通过 Amazon Virtual Private Cloud (VPC) 端点进行访问的策略，则除了刚刚添加的 TableauS3ReplicationRoleAccess 之外，您还必须更改存储桶策略。有关详细信息，请参见 AWS 网站上的[如何只允许特定 VPC 端点或 IP 地址访问 Amazon S3 存储桶？](https://aws.amazon.com/premiumsupport/knowledge-center/block-s3-traffic-vpc-ip/)。
    
    如果当前存储桶策略包含这样的 VPC 限制：
    
    {
        "Sid": "Restricted VPC Access",
        "Effect": "Deny",
        "Principal": "\*",
        "Action": "s3:\*",
        "Resource": \[
            "arn:aws:s3:::S3-BUCKET-NAME",
            "arn:aws:s3:::S3-BUCKET-NAME/\*"
        \],
        "Condition": {
            "StringNotEquals": {
                "aws:SourceVpc": "vpc-<ID>"
            }
        }
    }
    
    然后编辑“Condition”列表。使用[按区域划分的角色映射](#role-mapping-by-region)表查找特定于区域的角色和角色 ID，然后替换 `HYPERFORCE-IAM-ROLE` 和 `HYPERFORCE-IAM-ROLE-ID`。
    
    "StringNotLike": {
        "aws:userId": \["HYPERFORCE-IAM-ROLE-ID:\*"\]
    },
    "ArnNotLike": {
        "aws:PrincipalArn": "HYPERFORCE-IAM-ROLE"
    }
    
    编辑后的策略应该如下所示：
    
    {
        "Sid": "Restricted VPC Access",
        "Effect": "Deny",
        "Principal": "\*",
        "Action": "s3:\*",
        "Resource": \[
            "arn:aws:s3:::S3-BUCKET-NAME",
            "arn:aws:s3:::S3-BUCKET-NAME/\*"
        \],
        "Condition": {
            "StringNotLike": {
                "aws:userId": \["HYPERFORCE-IAM-ROLE-ID:\*"\]
            },
            "ArnNotLike": {
                "aws:PrincipalArn": "HYPERFORCE-IAM-ROLE"
            },
            "StringNotEquals": {
                "aws:SourceVpc": "vpc-<ID>"
            }
        }
    }
    
    此策略明确允许 Hyperforce IAM 角色使用 ReplicateObject 和 ReplicateDelete。它还会从现有显式 VPC 拒绝语句中排除该角色。
5. 单击“Save changes”（保存更改）。

## 按区域划分的角色映射

在配置 S3、密钥管理服务和 VPC 策略时，使用此表查找特定于区域的角色和 ID。

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 14%;"><col style="width: 14%;"><col style="width: 14%;"><col style="width: 14%;"><col style="width: 14%;"><col style="width: 14%;"></colgroup><tbody><tr><th colspan="2">地点</th><td><b>Hyperforce 区域</b></td><td style="font-weight: bold;">Pod（<b>Pod 名称</b>）</td><td><b>Hyperforce IAM 角色</b></td><td><b>Hyperforce IAM 角色 ID</b></td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="6">亚太地区</td><td><p>澳大利亚</p></td><td><p>ap-southeast-2</p></td><td><p>prod-apsoutheast-a</p></td><td><p>arn:aws:iam::667498515984:role/prod-replication-rule-role</p></td><td><p>AROAZW2QDBYIELBSU3VDC</p></td></tr><tr><td>印度</td><td>ap-south-2</td><td>prod-in-a</td><td>arn:aws:iam::119877853097:role/prod-replication-rule-role</td><td>AROARX2KG36USNTHK2AAX</td></tr><tr><td><p>印度尼西亚</p></td><td><p>ap-southeast-3</p></td><td><p>prod-apsoutheast-c</p></td><td><p>arn:aws:iam::892386869973:role/prod-replication-rule-role</p></td><td><p>AROA47RTHALKXJHOEM32G</p></td></tr><tr><td><p>日本</p></td><td><p>ap-northeast-1</p></td><td><p>prod-apnortheast-a</p></td><td><p>arn:aws:iam::349070092441:role/prod-replication-rule-role</p></td><td><p>AROAVCRRS5CM6KOVJGVDJ</p></td></tr><tr><td><p>新加坡</p></td><td><p>ap-southeast-1</p></td><td><p>prod-apsoutheast-b</p></td><td><p>arn:aws:iam::005102551263:role/prod-replication-rule-role</p></td><td><p>AROAQCMBCYDP4EQ7BSYPQ</p></td></tr><tr><td>韩国</td><td>ap-northeast-2</td><td>prod-kr-a</td><td>arn:aws:iam::943538517075:role/prod-replication-rule-role</td><td>AROA5XL2HGRJVG2MZNCKD</td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;">加拿大</td><td><p>魁北克</p></td><td><p>ca-central-1</p></td><td><p>prod-ca-a</p></td><td><p>arn:aws:iam::075540750887:role/prod-replication-rule-role</p></td><td><p>AROARDFUUMITZCISXK6GD</p></td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">欧洲</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">德国</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">eu-central-1</td><td><p>dub01 (DUB01)</p></td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">arn:aws:iam::337853574888:role/prod-replication-rule-role</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">AROAU5KNEN3UM57STAJFK</td></tr><tr><td><p>eu-west-1a (EW1A)</p></td></tr><tr><td>瑞士</td><td>eu-central-2</td><td>prod-ch-a</td><td>arn:aws:iam::623102672691:role/prod-replication-rule-role</td><td>AROAZCE6QH4Z33FOSZXGJ</td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="1">英国</td><td><p>eu-west-2</p></td><td><p>prod-uk-a</p></td><td><p>arn:aws:iam::112108976196:role/prod-replication-rule-role</p></td><td><p>AROARUGRXHBCNE3KR64LZ</p></td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">美国 - 西部</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">俄勒冈州</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">us-west-2</td><td><p>10ax (10AX)</p></td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">arn:aws:iam::675003682462:role/prod-replication-rule-role</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">AROAZ2KK2Z2PMO2HWNLWH</td></tr><tr><td><p>10ay (10AY)</p></td></tr><tr><td><p>10az (10AZ)</p></td></tr><tr><td><p>uw2b (UW2B)</p></td></tr><tr><td><p>prod-uswest-c</p></td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">美国 - 东部</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">弗吉尼亚州</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">us-east-1</td><td><p>prod-useast-a</p></td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">arn:aws:iam::792479604904:role/prod-replication-rule-role</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">AROA3RA3XECUCMUTXI34R</td></tr><tr><td><p>prod-useast-b</p></td></tr><tr><td><p>us-east-1 (useast-1)</p></td></tr><tr><td><p>prod-useast-c</p></td></tr></tbody></table>

## 步骤 3.配置 Tableau Cloud

1. 导航到您的 Tableau 站点。
2. 在“设置”页面上，选择“集成”选项卡。
3. 在“活动日志”部分，选择“启用”按钮。
4. 在“设置连接”对话框中输入以下信息：
    
    1. 在“AWS 帐号”框中，输入 12 位的 AWS 帐号。这是与您的 Amazon S3 存储桶位置关联的 AWS 帐号。
    2. 在“S3 存储桶名称”框中，输入将在其中传送活动日志文件的 Amazon S3 存储桶的名称。这是您在[步骤 2.创建 Amazon S3 存储桶并设置权限](#Step2CreateS3Bucket)中创建的 Amazon S3 存储桶。这必须是根据 AWS 存储桶名称要求有效的名称。
    3. 在“KMS 密钥 ARN”框中，输入您在[步骤 2.创建 Amazon S3 存储桶并设置权限](#Step2CreateS3Bucket)中创建的 KMS 密钥 Amazon 资源名称 (ARN)。ARN 中的帐号必须与提供的 AWS 帐号匹配，并且格式有效（即 arn:aws:kms:_<区域>_:_<帐户 id>_:key/_<密钥 id>_）。
5. 单击“提交”。
    
    当系统尝试将文本文件复制到目标 Amazon S3 存储桶以测试连接时，连接状态列将显示“正在进行”。
    
    文件成功复制到目标 Amazon S3 存储桶后，连接状态列将显示“待验证”，并显示一个小部件以输入“测试文件内容”。您可能需要刷新页面才能看到更新。

## 验证安全文件复制

1. 转到目标 Amazon S3 存储桶并找到以 siteLuid 开头的文件夹（名称的其余部分是站点的唯一标识符）。
2. 找到名为 `SECURITY_VERIFICATION_FILE.txt` 的文本文件。
3. 下载并打开该文本文件。
4. 将文本内容复制到文件中：
5. 返回“设置”页面，将文本内容粘贴到“文本文件内容”输入字段中，然后单击“提交”。
6. 如果提交的内容正确，则连接状态变为“活动”。活动日志现已启用，数据将开始复制到目标 Amazon S3 存储桶。
7. 如果提交的内容不正确，将显示错误消息。检查内容是否正确复制，没有多余的字符或空格。

## 疑难解答

### 没有出现安全验证文件？

- 由于 Amazon S3 的限制，该文件最多可能需要 15 分钟才能出现在目标 Amazon S3 存储桶中。
    
    如果连接状态显示“正在进行”，则文件仍在尝试复制。有关详细信息，请参见 AWS 网站上的[复制疑难解答](https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-troubleshoot.html)。
- 连接状态“失败”意味着文件无法成功复制。
    
    确认 Amazon S3 存储桶策略和 AWS Key Management Service (KMS) 密钥策略的权限包含适当的语句。有关详细信息，请参见 AWS 网站上的以下主题：
    
    - [复制疑难解答](https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-troubleshoot.html)
    - [当源存储桶和目标存储桶由不同帐户拥有时配置复制](https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-walkthrough-2.html)
    - [我在我的存储桶之间设置了复制，但新对象没有复制。我该如何解决这个问题？](https://help.tableau.com/current/online/zh-cn/%3Chttps://aws.amazon.com/premiumsupport/knowledge-center/s3-troubleshoot-replication/#:~:text=To troubleshoot objects that aren,object to the source bucket.>)

### 日志文件到达 Amazon S3 存储桶所需的其他设置

- Amazon S3 存储桶启用了“存储桶版本控制”（在“属性”\>“存储桶版本控制”下）。
- Amazon S3 存储桶已启用“阻止所有公共访问” （在“权限”\>“阻止公共访问（存储桶设置）”下）。
- Amazon S3 存储桶仅对“存储桶所有者”具有以下 ACL 权限（在“权限”\>“访问控制列表 (ACL)”下）：
    
    - 对象：列出、写入
    - 存储桶 ACL：读取、写入
- KMS 密钥权限策略包含[步骤 2.创建 Amazon S3 存储桶并设置权限](#Step2CreateS3Bucket)中的语句，步骤 2. i.（在“属性”\>“默认加密”下，单击“AWS KMS 密钥 ARN”下的 ARN 以转到 KMS 密钥策略）。
- Amazon S3 存储桶启用了默认加密并启用了存储桶密钥（在“属性”>“默认加密”下）。
- Amazon S3 存储桶权限策略（在“权限” >“存储桶策略”下）与说明中的完全匹配。确保您已将示例值“S3-BUCKET-NAME”替换为您刚刚创建的 Amazon S3 存储桶。

### 欧洲 - 爱尔兰 Pod 上站点的 AWS 区域变更

在 2024 年 8 月到 2025 年 3 月之间，Tableau Cloud 站点已迁移到 Salesforce 的[Hyperforce](https://help.salesforce.com/s/articleView?id=000388902&type=1)。作为迁移的一部分， 爱尔兰区域的 pod 已迁移到德国区域。如果您的站点位于爱尔兰区域的 pod 上，则需要重新配置活动日志以使用新区域德国中的 AWS S3 存储桶。