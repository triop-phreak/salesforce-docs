---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 97b9a5bbea1a06a117e30cca0421ee7ffb4715ab875602efe56ef90a027cf6d6
title: 创建性能记录
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/perf_record_create_server.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/perf_record_create_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f3ce4c3831fae9b7d53a9727cc19e81cc4f68c125f541ba1f144b528551cef34
description: Enable and create a performance recording for a view on Tableau Server.
---
[跳转到主要内容](#main-content)

# 创建性能记录

利用 Tableau 中的性能记录功能，您可以在与工作簿交互时记录关键事件的相关性能信息。然后，您可以在工作簿中查看 Tableau 为分析和解决已知会影响性能的不同事件而创建的性能指标：

- 查询执行
- 编译查询
- 地理编码
- 连接到数据源
- 布局计算
- 数据提取生成
- 混合数据
- 服务器呈现（仅限 Tableau Server）

Tableau 支持人员在与您一起诊断性能问题时可能会请求您创建性能工作簿。

期望使用 Windows 版 Tableau Server？请参阅[创建性能记录](https://help.tableau.com/current/server/zh-cn/perf_record_create_server.htm "在新浏览器选项卡中打开主题")。

## 为站点启用性能记录

默认情况下，不会为站点启用性能记录。服务器管理员可逐站点启用性能记录。

1. 导航到要为其启用性能记录的站点。
2. 选择“设置”：
    
    ![工作簿性能指标页面。](/tableau/current/zh-cn/server-linux/zh-cn/Img/server-workbook-perf-metrics-settings.png)
3. 在“工作簿性能指标”下，选择“记录工作簿性能指标”。
4. 选择“保存”。

## 为视图启动性能记录

1. 打开要为其记录性能的视图。
    
    当您打开视图时，Tableau Server 会在 URL 后面附加“:iid=<_n_\>”（在 URL 之后）。这是会话 ID。例如：
    
    http://10.32.139.22/#/views/Coffee\_Sales2013/USSalesMarginsByAreaCode?:iid=1
2. 在视图 URL 结尾紧靠会话 ID 前面键入 `:record_performance=yes&`。例如：
    
    http://10.32.139.22/#/views/Coffee\_Sales2013/USSalesMarginsByAreaCode?:record\_performance=yes&:iid=1
3. 选择工具栏中的**“刷新”**按钮。
4. 加载视图。

## 查看性能记录

进行性能记录时，菜单栏上会显示一个新图标：

![](/tableau/current/zh-cn/server-linux/zh-cn/Img/server_perf_recording.png)

使用此选项查看性能记录：

1. 单击“查看性能记录数据”图标以打开性能工作簿。这是性能数据的最新快照。当您继续使用视图时，可以继续创建其他快照，性能数据是累计的。
2. 移动到其他页面或从 URL 中移除 `:record_performance=yes` 可停止记录。

## 使用性能记录

有关如何解读性能记录的信息，请参见[解释性能记录](https://help.tableau.com/current/server-linux/zh-cn/perf_record_interpret_server.htm)。