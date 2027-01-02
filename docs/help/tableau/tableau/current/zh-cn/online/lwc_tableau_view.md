---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e3441e63a0d10e625f5d48ab514b0d01b7e36c1459eab848aabb4e82d22fb6e6
title: 配置 Tableau 视图 Lightning Web 组件
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/lwc_tableau_view.md
canonical_url: https://help.tableau.com/current/online/zh-cn/lwc_tableau_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7b828a997788372f93133fc1354079c39801cda88e2b3e1abb2e5faf878cdea9
description: Configure a Tableau View Lightning web component on Salesforce Lightning pages.
products:
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 配置 Tableau 视图 Lightning Web 组件

Tableau 视图 Lightning Web 组件 (LWC) 允许 Salesforce 客户将嵌入的 Tableau 视图从 Tableau Cloud 或 Tableau Server 拖放到 Salesforce Lightning 页面上。Tableau 视图 LWC 支持嵌入应用程序、主页和记录页面以及 Experience Cloud 页面。

有关打开 Tableau LWC、添加受信任 URL、设置无缝身份验证和主机映射以及将组件添加到 Lightning 页面的说明，请参见[配置 Tableau Lightning Web 组件](https://help.tableau.com/current/online/zh-cn/lwc_seamless_auth.htm)。

将 Tableau 视图 LWC 添加到 Lightning 页面后，配置组件字段。

组件字段描述<table class="table--plain"><colgroup><col></colgroup><colgroup><col></colgroup><tbody><tr><td><strong>组件字段</strong></td><td><strong>描述</strong></td></tr><tr><td>Tableau 视图的 URL</td><td><p>此字段为必填项。输入要嵌入的 Tableau 视图的 URL。</p><p>若要查找 URL，请打开新选项卡并找到您要嵌入的 Tableau 视图。选择<span class="uicontrol">“共享”</span>，然后选择<span class="uicontrol">“复制连接”</span>。</p><p><strong>注意：</strong>该 URL 必须是视图的 URL，而不是工作簿的 URL。</p></td></tr><tr><td>启用单点登录</td><td>如果您使用基于令牌的身份验证，则需要选中此框。</td></tr><tr><td>站点 ID</td><td>如果没有为<span class="uicontrol">“Tableau 视图”</span>字段中使用的 URL 指定主机映射，则无缝身份验证需要此字段。如果 Tableau 站点存在主机映射，则该字段的内容将被忽略。</td></tr><tr><td>显示选项卡</td><td>如果您想显示选项卡，请选中该框。</td></tr><tr><td>显示工具栏</td><td>如果您想显示工具栏，请选中该框。</td></tr><tr><td>高度</td><td>以像素为单位的高度。</td></tr><tr><td>自定义查询参数</td><td>用于添加自定义参数和用于视图的静态筛选。输入 FieldName=FieldValue（例如，Manufacturer=3M 或 Region=North）。</td></tr><tr><td>UAF 定义名称</td><td><strong>“应用程序”、“主页”和“记录”页面</strong><p>从 Tableau UAF 声明定义设置中配置的 UAF 声明定义中进行选择。</p><p>若要添加定义，请执行以下操作：</p><ol><li value="1"><p>选择<span class="uicontrol">“选择…”</span>。</p></li><li value="2"><p>使用箭头将可用的定义移动到<span class="uicontrol">“已选定”</span>字段。</p></li><li value="3"><p>选择<span class="uicontrol">“确定”</span>。</p></li></ol><p><strong>Experience Cloud 页面</strong></p><p>输入以逗号分隔的 UAF 声明定义名称列表。若要复制定义名称，请从 Salesforce 应用程序中导航到<span class="uicontrol">“Tableau UAF Claims Definition”（Tableau UAF 声明定义）</span>设置页面，然后选择<span class="uicontrol">“Copy”（复制）</span>。</p></td></tr><tr><td>调试模式</td><td>选中该框以打开调试模式。</td></tr><tr><td>强制刷新切换</td><td>进行故障排除时，您可以切换此复选框以仅刷新此组件，而不是刷新整个 Lightning 应用程序生成器页面或 Lightning 页面上的所有组件。</td></tr><tr><td>设置组件可见性：筛选器</td><td><p>创建筛选器以决定何时显示组件。例如，您可以根据特定用户、权限或设备规格进行筛选。</p><p>添加筛选器：</p><ol><li value="1">选择<span class="uicontrol">“添加筛选器”</span>。</li><li value="2">选择<span class="uicontrol">“选择”</span>以选择要筛选的字段。</li><li value="3">完成您的选择，然后选择<span class="uicontrol">“完成”</span>。</li><li value="4">选择<span class="uicontrol">“完成”</span>保存筛选器。</li></ol><p><strong>重要信息</strong>：您必须输入数据源中定义的字段名称。例如，如果数据源是英文的，但数据源字段为用户翻译为日语，则用户必须输入原始的英文字段名称。</p></td></tr></tbody></table>

### 仅在记录页面上可用的字段

通过以下字段，可以动态筛选最多两个字段。例如，您可以使用复选框筛选“帐户 ID”，使用高级筛选筛选滤“州/省/市/自治区”。

组件字段描述

<table class="table--plain"><colgroup><col></colgroup><colgroup><col></colgroup><tbody><tr><td><strong>组件字段</strong></td><td><strong>描述</strong></td></tr><tr><td>按记录 ID 筛选</td><td>用于使用记录 ID 动态筛选视图。视图数据源中的字段名称必须与“记录类型 ID”格式匹配并且区分大小写。例如，如果 Lightning 页面用于帐户记录，则视图中的字段必须命名为“帐户 ID”。</td></tr><tr><td>Tableau 动态筛选器名称</td><td>用于使用当前记录中的特定字段进行动态筛选。输入视图数据源中的字段名称。</td></tr><tr><td>Salesforce 动态筛选器值</td><td>用于使用当前记录中的特定字段进行动态筛选。在 Salesforce 记录上选择相应的字段。</td></tr></tbody></table>

## Tableau 视图组件故障排除

从包含 Tableau 视图 Lightning Web 组件的页面中，选择齿轮图标，然后选择“编辑页面”。

1. 单击 Tableau 视图 Lightning Web 组件以打开属性编辑器。
2. 确认**“Tableau 视图字段的 URL”**包含 Tableau 视图（而不是工作簿）的有效 URL。打开 Tableau 视图的“共享”对话框，然后选择“复制链接” 。
3. 必须选中“启用单点登录”复选框。
4. 如果尚未为此站点保存主机映射，请验证“站点 ID”字段。**注意**：如果为站点定义了主机映射，则站点 ID 字段将被忽略。

- 对于 Tableau Cloud，必须使用从嵌入式 Tableau 视图共享对话框复制的站点 ID 填充该字段。
- 对于 Tableau Server，该字段必须为空。

有关其他 Tableau LWC 和无缝身份验证信息以及故障排除，请参见[配置 Tableau Lightning Web 组件](https://help.tableau.com/current/online/zh-cn/lwc_seamless_auth.htm)。