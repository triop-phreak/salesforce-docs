---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e98c9cc6e2288643e094e31afa670d32b12e57f6be42ba551ce74b1521e8498b
title: 配置 Tableau Pulse Lightning Web 组件
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/lwc_tableau_pulse.md
canonical_url: https://help.tableau.com/current/online/zh-cn/lwc_tableau_pulse.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 94036ca9d583d1bf29026ae8622f96df32ff5b79e32f3bf4b6a25a5ae18996d6
description: Configure a Tableau Pulse Lightning web component on Salesforce Lightning pages.
products:
  - Tableau Cloud
---
[跳转到主要内容](#main-content)

# 配置 Tableau Pulse Lightning Web 组件

Tableau Pulse Lightning Web 组件 (LWC) 允许 Salesforce 客户将嵌入的 Tableau Pulse 指标从 Tableau Cloud 拖放到 Salesforce Lightning 页面上。Tableau Pulse LWC 支持嵌入应用程序、主页和记录页面，以及 Experience Cloud 和 Salesforce Utility Bar。

有关打开 Tableau LWC、添加受信任 URL、设置无缝身份验证和主机映射以及将组件添加到 Lightning 页面的说明，请参见[配置 Tableau Lightning Web 组件](https://help.tableau.com/current/online/zh-cn/lwc_seamless_auth.htm)。

将 Tableau Pulse LWC 添加到 Lightning 页面后，配置组件字段。

组件字段描述<table class="table--plain"><colgroup><col></colgroup><colgroup><col></colgroup><tbody><tr><td><strong>组件字段</strong></td><td><strong>描述</strong></td></tr><tr><td>Tableau Pulse URL</td><td>此字段为必填项。输入要嵌入的 Tableau Pulse 页面或指标的 URL。</td></tr><tr><td>站点 ID</td><td>如果没有为<strong>“Tableau Pulse URL”</strong>字段中使用的 URL 指定主机映射，则无缝身份验证需要此字段。如果 Tableau 站点存在主机映射，则该字段的内容将被忽略。</td></tr><tr><td>高度</td><td>以像素为单位的高度。当设置为默认值 0 时，高度会自动调整以最好地适应所选的布局。</td></tr><tr><td>布局</td><td>确定显示的细节的大小和级别。从“完整”、“紧凑”或“迷你”中选择。</td></tr><tr><td>UAF 定义名称</td><td><p><strong>“应用程序”、“主页”和“记录”页面</strong></p><p>从 Tableau UAF 声明定义设置中配置的 UAF 声明定义中进行选择。</p><p>若要添加定义，请执行以下操作：</p><ol><li value="1"><p>选择<span class="uicontrol">“选择…”</span>。</p></li><li value="2"><p>使用箭头将可用的定义移动到<span class="uicontrol">“已选定”</span>字段。</p></li><li value="3"><p>选择<span class="uicontrol">“确定”</span>。</p></li></ol><p><strong>Experience Cloud 页面和 Salesforce Utility Bar</strong></p><p>输入以逗号分隔的 UAF 声明定义名称列表。若要复制定义名称，请从 Salesforce 应用程序中导航到<span class="uicontrol">“Tableau UAF Claims Definition”（Tableau UAF 声明定义）</span>设置页面，然后选择<span class="uicontrol">“Copy”（复制）</span>。</p></td></tr><tr><td>调试模式</td><td>选中该框以打开调试模式。</td></tr><tr><td>强制刷新切换</td><td>进行故障排除时，您可以切换此复选框以仅刷新此组件，而不是刷新整个 Lightning 应用程序生成器页面或 Lightning 页面上的所有组件。</td></tr><tr><td>设置组件可见性：筛选器</td><td><p>创建筛选器以决定何时显示组件。例如，您可以根据特定用户、权限或设备规格进行筛选。</p><p>添加筛选器：</p><ol><li value="1">选择<span class="uicontrol">“添加筛选器”</span>。</li><li value="2">选择<span class="uicontrol">“选择”</span>以选择要筛选的字段。</li><li value="3">完成您的选择，然后选择<span class="uicontrol">“完成”</span>。</li><li value="4">选择<span class="uicontrol">“完成”</span>保存筛选器。</li></ol><p><strong>重要信息</strong>：您必须输入数据源中定义的字段名称。例如，如果数据源是英文的，但数据源字段为用户翻译为日语，则用户必须输入原始的英文字段名称。</p></td></tr><tr><td>静态筛选器</td><td>向 Tableau Pulse 指标添加静态筛选器（例如，Region=North）。</td></tr></tbody></table>

### 仅在记录页面上可用的字段

通过以下字段，可以动态筛选最多两个字段。例如，您可以使用复选框筛选“帐户 ID”，使用高级筛选筛选滤“州/省/市/自治区”。

组件字段描述

<table class="table--plain"><colgroup><col></colgroup><colgroup><col></colgroup><tbody><tr><td><strong>组件字段</strong></td><td><strong>描述</strong></td></tr><tr><td>按记录 ID 筛选</td><td>用于使用记录 ID 动态筛选视图。Pulse 指标数据源中的字段名称必须与“记录类型 Id”格式匹配并且区分大小写。例如，如果 Lightning 页面用于帐户记录，则 Pulse 指标中的字段必须命名为“帐户 ID”。</td></tr><tr><td>Tableau 动态筛选器名称</td><td>用于使用当前记录中的特定字段进行动态筛选。输入Pulse 指标数据源中的字段名称。</td></tr><tr><td>Salesforce 动态筛选器值</td><td>用于使用当前记录中的特定字段进行动态筛选。在 Salesforce 记录上选择相应的字段。</td></tr></tbody></table>

## Tableau Pulse 组件故障排除

从包含 Tableau Pulse Lightning Web 组件的页面中，选择齿轮图标，然后选择“编辑页面”。

1. 单击 Tableau Pulse Lightning Web 组件以打开属性编辑器。
2. 确认**“Tableau Pulse URL”**字段包含 Tableau Pulse 页面或指标的有效 URL。
3. 验证**“站点 ID”**字段是否已使用 Tableau 站点的站点 ID 填充。若要查找站点 ID，请从 Tableau 站点打开工作簿或视图的“共享”对话框。

有关其他 Tableau LWC 和无缝身份验证信息以及故障排除，请参见[配置 Tableau Lightning Web 组件](https://help.tableau.com/current/online/zh-cn/lwc_seamless_auth.htm)。