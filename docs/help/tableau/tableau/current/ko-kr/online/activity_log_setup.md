---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 67deebba775efb3f91b2f54f982487e054b3765e5aaf71f9c7ac6ef521749c23
title: 작업 로그 설정
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/activity_log_setup.md
canonical_url: https://help.tableau.com/current/online/ko-kr/activity_log_setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dd25705d75419f8521fafbd88303fa6adc98a82f645143ce678b3516adec58a9
description: Configuration steps for setting up the Activity Log.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 작업 로그 설정

> [!TIP]
> 
> **중요:** 2026년 3월 16일과 3월 31일 사이에 Tableau Cloud의 작업 로그 기능이 Hyperforce로 마이그레이션되었습니다.필요한 정책 업데이트 및 새 폴더 구조에 대한 자세한 내용은 [Hyperforce 마이그레이션 정보](#hyperforce-migration)를 참조하십시오.

작업 로그에는 규정 준수, 모니터링 및 감사에 사용할 수 있는 자세한 Tableau 배포 관련 이벤트가 포함됩니다.작업 로그를 사용하려면 다음 단계를 완료해야 합니다.

## 필수 요건

작업 로그를 사용하려면 다음이 있어야 합니다.

- Advanced Management가 포함된 Tableau Cloud
- AWS(Amazon Web Services) 계정
- 데이터를 수신할 Amazon S3(Simple Storage Service) 버킷
    
    - Amazon S3 버킷은 설정 프로세스 중에 만듭니다.현재 직접 클라우드 저장소 동기화 통합에 지원되는 옵션은 Amazon S3가 유일합니다.
    - Tableau Cloud 사이트가 호스트되는 동일한 AWS 리전에 Amazon S3 버킷을 만들어야 합니다.데이터 위치에 대한 자세한 내용은 [클라우드 보안](https://help.tableau.com/current/online/ko-kr/to_security.htm#data-location)와 [데이터 공급자 권한 부여를 위한 IP 주소](https://help.tableau.com/current/online/ko-kr/to_keep_data_fresh.htm#safelist)를 참조하십시오.
        
        **중요:** Hyperforce로의 Tableau Cloud 마이그레이션 일환으로 유럽 아일랜드 지역의 포드가 유럽 독일 지역으로 이동했습니다.사이트가 유럽 아일랜드 포드에 있던 경우 새 지역인 유럽 독일에서 AWS S3 버킷을 사용하도록 작업 로그를 재구성해야 합니다.자세한 내용은 아래의 [유럽 - 아일랜드 포드에 있는 사이트에 대한 AWS 리전 변경](#hyperforce)을 참조하십시오.
- Amazon S3 버킷에 대한 AWS KMS(Key Management Service) 단일 리전 키(설정 중에 만든 키)

## Hyperforce 마이그레이션 정보

규정 준수를 강화하고 보안, 개인정보 보호 및 지역 가용성을 개선하기 위해 작업 로그 기능이 2026년 3월에 Hyperforce로 마이그레이션되었습니다.이번 인프라 변경으로 인해 작업 로그가 지역별 아키텍처로 전환되었으며, 이에 따라 로그 전달을 위해 해당 지역 전용 IAM 역할을 사용해야 합니다.

### 정책 요구 사항

S3, KMS 및 VPC 정책에는 사이트가 호스팅되는 지역에 해당하는 IAM 역할과 ID가 필요합니다.이 지역별 Hyperforce 값은 이전 Tableau IAM 역할(`arn:aws:iam::061095916136:role/prod-replication-rule-role`) 및 ID(`AROAQ4OMZWJUBZG3DRFW5`)를 대체합니다.사이트에 맞는 값을 찾으려면 [지역별 역할 매핑](#role-mapping-by-region) 테이블을 사용하십시오.

마이그레이션에 대한 자세한 내용은 Salesforce 도움말에서 [Hyperforce 마이그레이션으로 인한 Tableau Cloud 작업 로그의 변경 사항(영문)](https://help.salesforce.com/s/articleView?id=005232922&type=1)을 참조하십시오.

### 폴더 구조

Hyperforce로 마이그레이션하면서 S3 버킷의 이벤트 파일 구성이 이벤트 처리 날짜와 시간을 기준으로 하는 계층 구조로 업데이트되었습니다.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 20%;"><col style="width: 40%;"><col style="width: 40%;"></colgroup><tbody><tr><td></td><th>마이그레이션 전</th><th>마이그레이션 후</th></tr><tr><th>저장소 패턴</th><td><code>eventCategory={}/ts={}/FILE</code></td><td><code>y={}/m={}/d={}/h={}/eventType={}/FILE</code></td></tr><tr><th>S3 경로 예</th><td><code>eventCategory=security/ts=20250802T064500Z/part-0-32708-online</code></td><td><code>y=2025/m=08/d=02/h=06/eventType=activity_log_settings_change/ActivityLog-88974c0f-d35a-4743-bd55-7fccce1d54a7-0-346425.txt</code></td></tr></tbody></table>

### 이벤트 특성

Hyperforce에 기록되는 작업 로그 이벤트에는 `eventProcessedTime` 특성이 포함됩니다.이 특성은 이벤트를 작업 로그에서 사용할 수 있게 된 시점의 대략적인 타임스탬프를 나타냅니다.자세한 내용은 [작업 로그의 site 이벤트 유형 참조](https://help.tableau.com/current/online/ko-kr/activity_log_schema.htm)를 참조하십시오.

## 1단계.AWS 계정 만들기

아직 AWS(Amazon Web Services) 계정이 없는 경우 AWS 웹 사이트에서 [AWS 계정을 등록](https://portal.aws.amazon.com/billing/signup?nc2=h_ct&src=header_signup&redirect_url=https%3A%2F%2Faws.amazon.com%2Fregistration-confirmation#/start/email)할 수 있습니다.

## 2단계.Amazon S3 버킷을 만들고 사용 권한 설정

1. 로그 데이터를 수신할 Amazon S3 버킷을 만듭니다.자세한 내용은 AWS 웹 사이트에서 [버킷 생성](https://docs.aws.amazon.com/AmazonS3/latest/userguide/create-bucket-overview.html)을 참조하십시오.
2. 다음 설정으로 Amazon S3 버킷을 구성합니다.
    
    1. Object Ownership(개체 소유권)에서 ACLs disabled(ACL 사용 안 함)(권장)를 선택합니다.이렇게 하면 버킷 소유자가 버킷에 기록되는 모든 개체의 소유자가 됩니다.
    2. Bucket Versioning(버킷 버전 지정)에서 Enable(사용)을 선택합니다.개체를 복제하려면 버킷 버전 지정을 사용해야 합니다.
    3. Default encryption(기본 암호화)에서 Enable(사용)을 선택합니다.
    4. AWS Key Management Service(SSE-KMS)를 선택합니다.
    5. Enter AWS KMS key ARN(AWS KMS 키 ARN 입력)을 선택합니다.
    6. Create key(키 생성) 단추를 클릭하여 새 AWS KMS(Key Management Service) 키를 만듭니다.
        
        **참고:** KMS 다중 리전 키는 지원되지 않습니다.
    7. Symmetric Key(대칭 키) 유형을 선택하고 Encrypt and decrypt Key usage(키 사용 암호화 및 해독)를 선택합니다.
    8. 별칭을 사용하여 키 이름을 지정한 다음 Review(검토) 페이지가 표시될 때까지 클릭합니다.
    9. 다음 문을 키 정책의 Statement list(문 목록)에 추가합니다.[지역별 역할 매핑](#role-mapping-by-region) 테이블에서 내 지역에 해당하는 역할을 찾은 다음 `HYPERFORCE-IAM-ROLE`을 바꿉니다.
        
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
        
        **참고:** 이 문이 있으면 Hyperforce IAM 역할을 사용하여 Amazon S3 버킷에 배치된 개체를 암호화할 수 있습니다.자세한 내용은 AWS 웹 사이트에서 [AWS KMS 키를 사용한 서버 측 암호화(SSE-KMS) 사용](https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html)을 참조하십시오.
        
        - "kms:GenerateDataKey"는 개체 복제본의 암호화를 위한 데이터 키를 생성하는 데 사용됩니다.
        - "kms:Encrypt"는 대상 S3 버킷에 만들어진 개체 복제본을 암호화하는 데 사용됩니다.
        - "Resource": "\*"는 복제 역할에 KMS 키 사용 권한만 부여하며 역할의 사용 권한 승격을 허용하지 않습니다.
    10. Finish(마침)를 클릭하여 KMS 키를 만듭니다.
    11. Create bucket(버킷 생성)을 클릭하여 Amazon S3 버킷을 만듭니다.
3. Amazon S3 버킷 정책의 사용 권한을 업데이트합니다.

1. Amazon S3 버킷을 열고 Permissions(사용 권한) 탭을 클릭합니다.
2. Bucket policy(버킷 정책) 섹션을 찾아서 Edit(편집)를 클릭합니다.
3. 다음 문을 버킷 정책의 Statement list(문 목록)에 추가합니다.
    
    - `S3-BUCKET-NAME`을 버킷 이름으로 바꿉니다.
    - [지역별 역할 매핑](#role-mapping-by-region) 테이블에서 내 지역에 해당하는 역할을 찾은 다음 `HYPERFORCE-IAM-ROLE`을 바꿉니다.
    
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
    
    **참고:** 이 문이 있으면 Hyperforce IAM 역할을 사용하여 개체를 버킷에 복제할 수 있습니다.자세한 내용은 AWS 웹 사이트에서 [소스 버킷과 대상 버킷을 서로 다른 AWS 계정에서 소유할 경우 권한 부여](https://docs.aws.amazon.com/AmazonS3/latest/userguide/setting-repl-config-perm-overview.html#setting-repl-config-crossacct)를 참조하십시오.
    
    - '\*'와 '<path>/\*'를 사용하면 지정된 버킷의 모든 접두사와 버킷의 경로에 대한 액세스 권한이 부여됩니다.
    - “s3:ReplicateObject”와 “s3:ReplicateDelete” 사용 권한은 개체를 복제하고 마커를 삭제하는 데 필요한 최소 사용 권한입니다.
4. 선택 사항입니다.대상 버킷에 Amazon Virtual Private Cloud(VPC) 끝점을 통한 액세스를 제한하는 정책이 있는 경우 방금 추가한 TableauS3ReplicationRoleAccess뿐 아니라 버킷 정책을 변경해야 합니다.자세한 내용은 AWS 웹 사이트에서 [특정 VPC 엔드포인트 또는 IP 주소만 Amazon S3 버킷에 액세스하도록 하려면 어떻게 해야 합니까?](https://aws.amazon.com/premiumsupport/knowledge-center/block-s3-traffic-vpc-ip/)를 참조하십시오.
    
    현재 버킷 정책에 다음과 같은 VPC 제한이 포함된 경우:
    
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
    
    그런 다음 'Condition' 목록을 편집합니다.[지역별 역할 매핑](#role-mapping-by-region) 테이블에서 내 지역에 해당하는 역할 및 역할 ID를 찾은 다음, `HYPERFORCE-IAM-ROLE` 및 `HYPERFORCE-IAM-ROLE-ID`를 바꿉니다.
    
    "StringNotLike": {
        "aws:userId": \["HYPERFORCE-IAM-ROLE-ID:\*"\]
    },
    "ArnNotLike": {
        "aws:PrincipalArn": "HYPERFORCE-IAM-ROLE"
    }
    
    편집된 정책은 다음과 같아야 합니다.
    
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
    
    이 정책은 Hyperforce IAM 역할에 ReplicateObject 및 ReplicateDelete 권한을 명시적으로 허용합니다.또한 기존의 명시적 VPC 거부 문에서 해당 역할을 제외합니다.
5. Save changes(변경 내용 저장)를 클릭합니다.

## 지역별 역할 매핑

S3, KMS 및 VPC 정책을 구성할 때 다음 테이블을 사용하여 지역별 역할과 ID를 확인하십시오.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 14%;"><col style="width: 14%;"><col style="width: 14%;"><col style="width: 14%;"><col style="width: 14%;"><col style="width: 14%;"></colgroup><tbody><tr><th colspan="2">위치</th><td><b>Hyperforce 지역</b></td><td style="font-weight: bold;">포드(<b>포드 이름</b>)</td><td><b>Hyperforce IAM 역할</b></td><td><b>Hyperforce IAM 역할 ID</b></td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="6">아시아 태평양</td><td><p>오스트레일리아</p></td><td><p>ap-southeast-2</p></td><td><p>prod-apsoutheast-a</p></td><td><p>arn:aws:iam::667498515984:role/prod-replication-rule-role</p></td><td><p>AROAZW2QDBYIELBSU3VDC</p></td></tr><tr><td>인도</td><td>ap-south-2</td><td>prod-in-a</td><td>arn:aws:iam::119877853097:role/prod-replication-rule-role</td><td>AROARX2KG36USNTHK2AAX</td></tr><tr><td><p>인도네시아</p></td><td><p>ap-southeast-3</p></td><td><p>prod-apsoutheast-c</p></td><td><p>arn:aws:iam::892386869973:role/prod-replication-rule-role</p></td><td><p>AROA47RTHALKXJHOEM32G</p></td></tr><tr><td><p>일본</p></td><td><p>ap-northeast-1</p></td><td><p>prod-apnortheast-a</p></td><td><p>arn:aws:iam::349070092441:role/prod-replication-rule-role</p></td><td><p>AROAVCRRS5CM6KOVJGVDJ</p></td></tr><tr><td><p>싱가포르</p></td><td><p>ap-southeast-1</p></td><td><p>prod-apsoutheast-b</p></td><td><p>arn:aws:iam::005102551263:role/prod-replication-rule-role</p></td><td><p>AROAQCMBCYDP4EQ7BSYPQ</p></td></tr><tr><td>대한민국</td><td>ap-northeast-2</td><td>prod-kr-a</td><td>arn:aws:iam::943538517075:role/prod-replication-rule-role</td><td>AROA5XL2HGRJVG2MZNCKD</td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;">캐나다</td><td><p>퀘벡</p></td><td><p>ca-central-1</p></td><td><p>prod-ca-a</p></td><td><p>arn:aws:iam::075540750887:role/prod-replication-rule-role</p></td><td><p>AROARDFUUMITZCISXK6GD</p></td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">유럽</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">독일</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">eu-central-1</td><td><p>dub01(DUB01)</p></td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">arn:aws:iam::337853574888:role/prod-replication-rule-role</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">AROAU5KNEN3UM57STAJFK</td></tr><tr><td><p>eu-west-1a(EW1A)</p></td></tr><tr><td>스위스</td><td>eu-central-2</td><td>prod-ch-a</td><td>arn:aws:iam::623102672691:role/prod-replication-rule-role</td><td>AROAZCE6QH4Z33FOSZXGJ</td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="1">영국</td><td><p>eu-west-2</p></td><td><p>prod-uk-a</p></td><td><p>arn:aws:iam::112108976196:role/prod-replication-rule-role</p></td><td><p>AROARUGRXHBCNE3KR64LZ</p></td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">미국 - 서부</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">오리건</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">us-west-2</td><td><p>10ax(10AX)</p></td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">arn:aws:iam::675003682462:role/prod-replication-rule-role</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">AROAZ2KK2Z2PMO2HWNLWH</td></tr><tr><td><p>10ay(10AY)</p></td></tr><tr><td><p>10az(10AZ)</p></td></tr><tr><td><p>uw2b(UW2B)</p></td></tr><tr><td><p>prod-uswest-c</p></td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">미국 - 동부</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">버지니아</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">us-east-1</td><td><p>prod-useast-a</p></td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">arn:aws:iam::792479604904:role/prod-replication-rule-role</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">AROA3RA3XECUCMUTXI34R</td></tr><tr><td><p>prod-useast-b</p></td></tr><tr><td><p>us-east-1(useast-1)</p></td></tr><tr><td><p>prod-useast-c</p></td></tr></tbody></table>

## 3단계.Tableau Cloud 구성

1. Tableau 사이트로 이동합니다.
2. 설정 페이지에서 통합 탭을 선택합니다.
3. 작업 로그 섹션에서 사용 단추를 선택합니다.
4. 연결 설정 대화 상자에서 다음 정보를 입력합니다.
    
    1. AWS 계정 번호 상자에 12자리 AWS 계정 번호를 입력합니다.이 번호는 Amazon S3 버킷 위치에 연결된 AWS 계정 번호입니다.
    2. S3 버킷 이름 상자에 활동 로그 파일이 전송될 Amazon S3 버킷 이름을 입력합니다.이 버킷은 [2단계.Amazon S3 버킷을 만들고 사용 권한 설정](#Step2CreateS3Bucket)에서 만든 Amazon S3 버킷입니다.[2단계.Amazon S3 버킷을 만들고 사용 권한 설정](#Step2CreateS3Bucket)합니다.AWS 버킷 이름 요구 사항에 따라 유효한 이름이어야 합니다.
    3. KMS 키 ARN 상자에 [2단계.Amazon S3 버킷을 만들고 사용 권한 설정](#Step2CreateS3Bucket)에서 만든 KMS 키 ARN(Amazon 리소스 이름)을 입력합니다.[2단계.Amazon S3 버킷을 만들고 사용 권한 설정](#Step2CreateS3Bucket)합니다.ARN의 계정 번호는 제공된 AWS 계정 번호와 일치해야 하며 유효한 형식(즉, arn:aws:kms:_<region>_:_<account-id>_:key/_<key-id>_)이어야 합니다.
5. 제출을 클릭합니다.
    
    시스템에서 연결을 테스트하기 위해 텍스트 파일을 Amazon S3 버킷에 복제하려고 하면 연결 상태 열에 진행 중 상태가 표시됩니다.
    
    파일이 대상 Amazon S3 버킷에 복제된 후에는 연결 상태 열에 확인 보류 중 상태가 표시되고 ‘테스트 파일 콘텐츠’를 입력할 수 있는 위젯이 표시됩니다.업데이트를 보려면 페이지를 새로 고쳐야 할 수 있습니다.

## 보안 파일 복제 확인

1. 대상 Amazon S3 버킷으로 이동하고 siteLuid로 시작되는 폴더를 찾습니다(나머지 이름은 사이트의 고유 식별자임).
2. 이름이 `SECURITY_VERIFICATION_FILE.txt`인 텍스트 파일을 찾습니다.
3. 텍스트 파일을 다운로드하고 엽니다.
4. 파일 안의 텍스트 콘텐츠를 복사합니다.
5. 설정 페이지로 돌아가서 텍스트 콘텐츠를 텍스트 파일 콘텐츠 입력 필드에 붙여 넣은 다음 제출을 클릭합니다.
6. 제출된 콘텐츠가 올바르면 연결 상태가 활성으로 변경됩니다.이제 작업 로그가 사용되고 대상 Amazon S3 버킷으로 데이터가 복제되기 시작합니다.
7. 제출된 콘텐츠가 올바르지 않으면 오류 메시지가 표시됩니다.콘텐츠가 추가 문자 또는 공백 없이 올바르게 복사되었는지 확인하십시오.

## 문제 해결

### 보안 확인 파일이 표시되지 않습니까?

- Amazon S3의 제한 사항으로 인해 파일이 대상 Amazon S3 버킷에 나타나려면 최대 15분이 걸릴 수 있습니다.
    
    연결 상태가 “진행 중”으로 표시되는 경우 파일 복제 시도가 여전히 진행 중인 것입니다.자세한 내용은 AWS 웹 사이트에서 [복제 문제 해결](https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-troubleshoot.html)을 참조하십시오.
- 연결 상태가 실패인 경우 파일을 복제할 수 없음을 의미합니다.
    
    Amazon S3 버킷 정책과 AWS KMS(Key Management Service) 키 정책의 사용 권한에 적절한 문이 포함되어 있는지 확인하십시오.자세한 내용은 AWS 웹 사이트에서 다음 항목을 참조하십시오.
    
    - [복제 문제 해결](https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-troubleshoot.html)
    - [원본 버킷과 대상 버킷을 서로 다른 계정에서 소유한 경우 복제 구성](https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-walkthrough-2.html)
    - [버킷 간에 복제를 설정했지만 새 개체가 복제되지 않습니다.이 문제를 해결하려면 어떻게 해야 합니까?](https://help.tableau.com/current/online/ko-kr/%3Chttps://aws.amazon.com/premiumsupport/knowledge-center/s3-troubleshoot-replication/#:~:text=To troubleshoot objects that aren,object to the source bucket.>)

### 로그 파일을 Amazon S3 버킷으로 전송하는 데 필요한 다른 설정

- Amazon S3 버킷에 Bucket Versioning(버킷 버전 관리)이 사용되도록 설정되어 있습니다(Properties(속성) > Bucket Versioning(버킷 버전 관리)).
- Amazon S3 버킷에 Block all public access(모든 공용 액세스 차단)가 사용되도록 설정되어 있습니다. 이 명령은 Permissions(사용 권한) > Block public access (bucket settings)(공용 액세스 차단(버킷 설정))에 위치합니다.
- Amazon S3 버킷에 "버킷 소유자"에 대한 다음 ACL 사용 권한만 있습니다. 이 명령은 Permissions(사용 권한) > Access Control List (ACL)(ACL(액세스 제어 목록))에 위치합니다.
    
    - 개체: 나열, 쓰기
    - 버킷 ACL: 읽기, 쓰기
- KMS 키 사용 권한 정책에 [2단계.Amazon S3 버킷을 만들고 사용 권한 설정](#Step2CreateS3Bucket)의 문이 포함되어 있습니다.[2단계.Amazon S3 버킷을 만들고 사용 권한 설정](#Step2CreateS3Bucket)2단계 [2단계.Amazon S3 버킷을 만들고 사용 권한 설정](#Step2CreateS3Bucket)(Properties(속성) > Default encryption(기본 암호화)에서 AWS KMS Key ARN(AWS KMS 키 ARN) 아래의 ARN을 클릭하여 KMS 키 정책으로 이동).
- Amazon S3 버킷에 기본 암호화가 사용되도록 설정되어 있고 버킷 키가 사용되도록 설정되어 있습니다(Properties(속성) > Default encryption(기본 암호화)).
- Amazon S3 버킷 사용 권한 정책(Permissions(사용 권한) > Bucket Policy(버킷 정책))이 지침의 정책과 명시적으로 일치합니다.예제 값 "S3-BUCKET-NAME"을 방금 만든 Amazon S3 버킷으로 바꾸었는지 확인하십시오.

### 유럽 - 아일랜드 포드에 있는 사이트에 대한 AWS 리전 변경

2024년 8월부터 2025년 3월 사이에 Tableau Cloud 사이트가 Salesforce의 [Hyperforce](https://help.salesforce.com/s/articleView?id=000388902&type=1)로 마이그레이션되었습니다.마이그레이션의 일환으로 아일랜드 지역의 포드가 독일 지역으로 이전되었습니다.사이트가 아일랜드 지역의 포드에 있던 경우 새 지역인 독일에서 AWS S3 버킷을 사용하도록 작업 로그를 재구성해야 합니다.