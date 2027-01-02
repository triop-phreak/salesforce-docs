---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 56b5503a59a35903d71d43eb835adb9be90dd0da6b05cd016512ca0dad86d7e0
title: Hyper Query Processing（测试版）
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/ts_hyper_query_processing.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/ts_hyper_query_processing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e00fd684d84ae9c4452bfcdf4f6ce2d81986501bd17f83818d1d9fdc38a4a93d
description: Understand and enable Hyper Query Processing (Beta) for the CDP connector.
---
[跳转到主要内容](#main-content)

# Hyper Query Processing（测试版）

**注意：**由于 Hyper Query Processing 是测试版本，因此名称可能会在正式发布之前更改。

客户数据平台 (CDP) 连接器现在由 Hyper Query Processing 引擎提供支持。它支持具有快速数据查询处理的交互式分析，并简化了连接到数据的体验，以加快数据探索。在使用实时连接和 Tableau 数据提取从 Tableau 查询客户数据平台数据时，Hyper Query Processing 引擎加快了查询时间。

> [!IMPORTANT]
> 
> **测试眰功能：**Hyper Query Processing 测试版功能免费提供额外功能。您可以自行决定选择试用此服务。对测试版服务的任何使用均受[协议和条款](https://www.salesforce.com/company/legal/agreements/)中规定的适用测试版服务条款的约束。

## 在 Tableau Server 中启用 Hyper Query Processing

完成以下步骤以启用 Hyper Query Processing。

1.连接到 Salesforce CDP。

2.按照屏幕上的说明安装 hyper jdbc 驱动程序。

`-Salesforce-cdp-hyper-beta-1.15.0.jar`，或从[此处](https://github.com/forcedotcom/Salesforce-CDP-jdbc/releases)下载 .jar 文件。

3.根据您的系统，将下载的文件移动到以下任一目录路径。

Windows：`C:\Program Files\Tableau\Drivers`

macOS： `/Users/[user]/Library/Tableau/Drivers`

4.将驱动程序移动到正确的路径后，再次进行连接。您的客户数据平台连接器已准备好在 Tableau Server 中使用。

**注意：** Hyper Query Processing 支持为测试版。它适用于 Tableau Server。Tableau Desktop 和 Tableau Online 将从 2022 年 12 月开始提供支持。这些日期可能会发生变化。

### 另请参见

- Tableau 帮助：[将 Tableau Server 连接到客户数据平台](https://help.tableau.com/current/server-linux/zh-cn/config_oauth_sfdc_cdp.htm)
- Salesforce 帮助：[在 Customer Data Platform 中设置 Tableau](https://help.salesforce.com/s/articleView?id=sf.c360_a_set_up_tableau_connected_app.htm&type=5&language=en_US)
- Salesforce 帮助：[在 Tableau 中启用 Customer Data Platform](https://help.salesforce.com/s/articleView?id=sf.c360_a_enable_tableau_connector.htm&type=5&language=en_US)
- Salesforce 帮助：[在 Tableau 中使用 Customer Data Platform](https://help.salesforce.com/s/articleView?id=sf.c360_a_using_customer_360_aud_data_in_tableau.htm&type=5&language=en_US)