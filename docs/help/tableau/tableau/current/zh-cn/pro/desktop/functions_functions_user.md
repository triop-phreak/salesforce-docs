---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 16c06d9f48ed559e9ded81e43b9ad119788914f6fa0ee5fcbc55ab3e3f4f8472
title: 用户函数
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/functions_functions_user.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/functions_functions_user.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 864499bc2da1eae1bd34f55e64438fd4db6c2e0fb0e7676b62503611672847ed
description: Reference for user functions used to build user filters and row-level security.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 用户函数

本文介绍 Tableau 中的用户函数及其用途。它还使用示例来演示如何创建用户计算。

## 为何使用用户函数

用户函数可用于创建用户筛选器或行级别安全筛选器，这些筛选器影响发布到 Tableau Server 或 Tableau Cloud 的可视化项，以便只有特定人员才能看到您的可视化项。

举例来说，如果您有一个发布到 Tableau Server 或 Tableau Cloud 的可视化项，该可视化项显示部门中每名员工的销售业绩。您可能希望只允许员工在访问该可视化项时查看自己的销售数字。

在这种情况下，您可以使用 ISMEMBEROF 函数创建一个字段，如果登录到服务器的人员的用户名是（服务器上）指定组（例如，“Managers”组）的成员，则该字段返回 true。然后，当您使用此计算字段筛选视图时，只有属于该组的人员才能看到数据。

本例中的计算可能如下所示：

ISMEMBEROF('Managers')

注意：如果组名称或用户名包含某些非字母数字字符，在使用函数时，您必须为特殊字符使用 HTML URL 编码。

某些特殊字符无需 HTML URL 编码即可使用，例如下划线、括号和感叹号。 `_ ( ) !` 许多其他字符必须编码。

例如，函数 `ISMEMBEROF("USERS+")` 需要编写为 `ISMEMBEROF("USERS%2B")`，因为“%2B”是“+”符号的 HTML URL 编码。有关 HTML URL 编码的信息，请参见 W3schools Web 开发者网站上的 [HTML URL 编码参考](https://www.w3schools.com/tags/ref_urlencode.asp)。

### 用于控制和自定义数据访问的用户属性函数

在 Tableau 中的用户函数中，有一部分称为用户属性函数的函数可用于根据访问内容的人员来隐藏或显示数据。为了使用户属性函数能够工作，必须在运行时将用户属性作为身份验证工作流的一部分传递给 Tableau。

作时的注意事项：

- 用户属性函数可以包含在 Tableau Desktop、Tableau Cloud 或 Tableau Server 中制作的内容中。
- Tableau Cloud 和 Tableau Server 上支持通过 OIDC 或 SAML 单点登录 (SSO) 工作流访问的内容中的用户属性函数。
- 在 Tableau Desktop、Tableau Cloud 或 Tableau Server 中进行制作时，无法预览包含这些函数的内容。用户属性函数将返回 NULL 或 FALSE 值。为确保用户属性函数按预期工作，我们建议您在内容可用后对其进行检查。有关包含这些用户函数的工作流的详细信息，请参见 [Tableau Embedding API v3](https://help.tableau.com/current/api/embedding_api/zh-cn/docs/embedding_api_user_attributes.html) 帮助、Tableau Cloud [OIDC](https://help.tableau.com/current/online/zh-cn/openid_auth_server_config.htm#user_attributes) 或 [SAML](https://help.tableau.com/current/online/zh-cn/saml_config_site.htm#user_attributes) 主题，或者 Tableau Server [OIDC](https://help.tableau.com/current/server/zh-cn/openid_auth_requirements.htm#user_attributes) 或 [SAML](https://help.tableau.com/current/server/zh-cn/config_saml.htm#user_attributes) 主题。
- 用户属性函数不能在依赖于 Tableau Bridge 的工作流中使用。

#### 工作流 1：嵌入工作流（具有 Tableau 已连接应用的 JWT 或统一访问令牌）

可以通过在 JSON Web 令牌 (JWT) 中传递的用户属性来启用嵌入内容中的用户属性函数（USERATTRIBUTE 和 USERATTRIBUTEINCLUDES）：

- Tableau Cloud 上的 [Tableau 已连接应用](https://help.tableau.com/current/online/zh-cn/connected_apps.htm)
- Tableau Server 2025.1 及更高版本上的 [Tableau 已连接应用](https://help.tableau.com/current/online/zh-cn/connected_apps.htm)
- Tableau Cloud 上的[统一访问令牌](https://help.tableau.com/current/api/cloud-manager/zh-cn/docs/unified_access_tokens.html)（从 2025 年 12 月开始）

当用户属性从 JWT 传递时，使用这些函数编写的嵌入内容可以控制和自定义向用户显示的数据。

**注意：**

- 查看 [Tableau Embedding API v3](https://help.tableau.com/current/api/embedding_api/zh-cn/docs/embedding_api_user_attributes.html#known-issues) 帮助以了解可能影响您的工作流程的_已知问题_和_限制_。
- 为了使用户属性起作用：
    
    - 在 Tableau Cloud 中，站点管理员必须 1) 启用“在身份验证工作流中控制用户访问”设置，2) 使用 JWT 中的用户属性声明值配置已连接应用或统一访问令牌，并且 3) 内容作者必须创建用户属性函数（USERATTRIBUTE 或 USERATTRIBUTEINCLUDES）。
    - 在 Tableau Server 中，服务器管理员必须 1) 使用 Tableau REST API 通过[更新站点](https://help.tableau.com/current/api/rest_api/zh-cn/REST/rest_api_ref_site.htm#update_site)方法启用用户属性功能，并根据需要启用 [features.VizDataServiceClientEnablee](https://help.tableau.com/current/server/zh-cn/cli_configuration-set_tsm.htm#uaf) TSM 选项，2) 使用 JWT 中的用户属性声明值配置已连接应用，并且 3) 内容作者必须创建[用户属性函数](https://help.tableau.com/current/pro/desktop/zh-cn/functions_functions_user.htm#user_attributes)。
        
        有关详细信息，请查看 Tableau Embedding API v3 帮助中的[使用用户属性自定义和控制数据访问](https://help.tableau.com/current/api/embedding_api/zh-cn/docs/embedding_api_user_attributes.html)。

#### 工作流 2：具有直接 SAML 或 OIDC 登录的内容工作流

除了上述嵌入工作流之外，用户属性函数功能将扩展到其他嵌入和非嵌入工作流。内容中的用户属性函数可以通过在 OIDC 声明或 SAML 断言中传递的用户属性来启用，如果用户配置为使用 OIDC 或 SAML SSO 登录，则在用户登录访问内容时捕获这些属性。当属性从声明或断言传递时，使用这些函数（USERATTRIBUTE 和 USERATTRIBUTEINCLUDES）制作的内容可以控制和自定义向用户显示的数据。

**注意：**

- 有关可能影响工作流的已知问题和限制，请参见 Tableau Cloud [OIDC](https://help.tableau.com/current/online/zh-cn/openid_auth_server_config.htm#user_attributes_known_issues) 或 [SAML](https://help.tableau.com/current/online/zh-cn/saml_config_site.htm#user_attributes_known_issues) 主题，或 Tableau Server [OIDC](https://help.tableau.com/current/server/zh-cn/openid_auth_requirements.htm#user_attributes) 或 [SAML](https://help.tableau.com/current/server/zh-cn/config_saml.htm#user_attributes) 主题（从 Tableau Server 2026.2 开始）。
- 为了使用户属性起作用，管理员必须在 OIDC 声明或 SAML 断言中包含用户属性，并且内容作者必须创建用户属性函数（USERATTRIBUTE 或 USERATTRIBUTEINCLUDES）。

## Tableau 中的可用用户函数

### FULLNAME( )

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>语法</td><td><code>FULLNAME( )</code></td></tr><tr><td>输出</td><td>字符串</td></tr><tr><td>定义</td><td><p>返回当前用户的全名。</p></td></tr><tr><td>示例</td><td><pre>FULLNAME( )</pre><p>此函数返回当前已登录用户的全名，例如“Hamlin Myrer”。</p><pre xml:space="preserve">[Manager] = FULLNAME( )</pre><p>如果经理“Hamlin Myrer”已登录，则仅当视图中的“Manager”字段包含“Dave Hallsten”时，此示例才会返回 TRUE。</p></td></tr><tr><td>说明</td><td><p>此函数检查：</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> 和 <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>：已登录用户的全名</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>：用户的本地或网络全名</li></ul><p><b>用户筛选器</b></p><p>用作筛选器时，计算字段（例如 <code>[Username field] = FULLNAME( )</code>）可用于创建用户筛选器，该筛选器仅显示与登录到服务器的人员相关的数据。</p></td></tr></tbody></table>

### ISFULLNAME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>语法</td><td><code>ISFULLNAME("User Full Name")</code></td></tr><tr><td>输出</td><td>布尔值</td></tr><tr><td>定义</td><td><p>如果当前用户的全名与指定的全名匹配，则返回 <code>TRUE</code>；如果不匹配，则返回 <code>FALSE</code>。</p></td></tr><tr><td>示例</td><td><pre>ISFULLNAME("Hamlin Myrer")</pre></td></tr><tr><td>说明</td><td><p><code>&lt;"User Full Name"&gt;</code> 参数必须是文字字符串，而非字段。</p><p>此函数检查：</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> 和 <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>：已登录用户的全名</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>：用户的本地或网络全名</li></ul></td></tr></tbody></table>

### ISMEMBEROF

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>语法</td><td><code>ISMEMBEROF("Group Name")</code></td></tr><tr><td>输出</td><td>布尔值或 null</td></tr><tr><td>定义</td><td><p>如果当前使用 Tableau 的用户是与给定字符串匹配的组的成员，则返回 <code>TRUE</code>，如果他们不是成员，则返回 <code>FALSE</code>，如果他们未登录，则返回 <code>NULL</code>。</p></td></tr><tr><td>示例</td><td><pre>ISMEMBEROF('Superstars')</pre><pre>ISMEMBEROF('domain.lan\Sales')</pre></td></tr><tr><td>说明</td><td><p><code>&lt;"Group Full Name"&gt;</code> 参数必须是文字字符串，而非字段。</p><p>如果用户已登录 <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> 或 <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>，组成员身份由 Tableau 组确定。如果给定字符串是“All Users”，该函数将返回 TRUE</p><p><code>ISMEMBEROF( )</code> 函数也将接受 Active Directory 域。必须使用组名称在计算中声明 Active Directory 域。</p><p>如果对用户的组成员身份进行更改，则基于组成员身份的数据更改将反映在新会话的工作簿或视图中。现有会话将反映陈旧数据。</p></td></tr></tbody></table>

### ISUSERNAME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>语法</td><td><code>ISUSERNAME("username")</code></td></tr><tr><td>输出</td><td>布尔值</td></tr><tr><td>定义</td><td>如果当前用户的用户名与指定的用户名匹配，则返回 <code>TRUE</code>；如果不匹配，则返回 <code>FALSE</code>。</td></tr><tr><td>示例</td><td><pre xml:space="preserve">ISUSERNAME("hmyrer")</pre></td></tr><tr><td>说明</td><td><p><code>&lt;"username"&gt;</code> 参数必须是文字字符串，而非字段。</p><p>此函数检查：</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> 和 <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>：已登录用户的用户名</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>：用户的本地或网络用户名</li></ul></td></tr></tbody></table>

### USERDOMAIN( )

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>语法</td><td><code>USERDOMAIN(&nbsp;)</code></td></tr><tr><td>输出</td><td>字符串</td></tr><tr><td>定义</td><td>返回当前用户的域。</td></tr><tr><td>说明</td><td><p>此函数检查：</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> 和 <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>：登录用户的用户域</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>：如果用户在域上，则为本地域</li></ul></td></tr></tbody></table>

### USERNAME( )

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>语法</td><td><code>USERNAME( )</code></td></tr><tr><td>输出</td><td>字符串</td></tr><tr><td>定义</td><td>返回当前用户的用户名。</td></tr><tr><td>示例</td><td><pre xml:space="preserve">USERNAME( )</pre><p>此函数返回已登录用户的用户名，例如“hmyrer”。</p><pre xml:space="preserve">[Manager] = USERNAME( )</pre><p>如果经理“hmyrer”已登录，则仅当视图中的“Manager”字段包含“hmyrern”时，此示例才会返回 TRUE。</p></td></tr><tr><td>说明</td><td><p>此函数检查：</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> 和 <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>：已登录用户的用户名</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>：用户的本地或网络用户名</li></ul><p><b>用户筛选器</b></p><p>用作筛选器时，计算字段（例如 <code>[Username field] = USERNAME( )</code>）可用于创建用户筛选器，该筛选器仅显示与登录到服务器的人员相关的数据。</p></td></tr></tbody></table>

### USERATTRIBUTE

**注意**：使用此函数之前，请参见[用于控制和自定义数据访问的用户属性函数](#user_attributes)。有关详细信息，根据您的工作流程，请参见 Embedding API v3 帮助中的[身份验证和嵌入式视图](https://help.tableau.com/current/api/embedding_api/zh-cn/docs/embedding_api_auth.html)、Tableau Cloud [OIDC](https://help.tableau.com/current/online/zh-cn/openid_auth_server_config.htm#user_attributes) 或 [SAML](https://help.tableau.com/current/online/zh-cn/saml_config_site.htm#user_attributes) 主题，或者 Tableau Server [OIDC](https://help.tableau.com/current/server/zh-cn/openid_auth_requirements.htm#user_attributes) 或 [SAML](https://help.tableau.com/current/server/zh-cn/config_saml.htm#user_attributes) 主题。

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>语法</td><td><code>USERATTRIBUTE('attribute_name')</code></td></tr><tr><td>输出</td><td>字符串或 null</td></tr><tr><td>定义</td><td><p>如果 <code>&lt;'attribute_name'&gt;</code> 是传递给 Tableau 的 JWT（通过已连接应用、UAT、OIDC 声明）或 SAML XML 响应的一部分，计算返回 <code>&lt;'attribute_name'&gt;</code> 的第一个值。</p><p>如果 <code>&lt;'attribute_name'&gt;</code> 不存在，则返回 null。</p></td></tr><tr><td>示例</td><td><p>假设“Region”（区域）是 JWT 或 SAML 响应中包含并传递给 Tableau 的用户属性。</p><p>作为工作簿作者，您可以将可视化项设置为根据指定区域筛选数据。在该筛选器中，您可以引用以下计算。</p><pre xml:space="preserve">[Region] = USERATTRIBUTE("Region")</pre><p>当来自西部地区的 User2 查看嵌入式可视化项时，Tableau 仅显示西部地区的相应数据。</p></td></tr><tr><td>说明</td><td>如果期望 <code>&lt;'attribute_name'&gt;</code> 返回多个值，您可以使用 <code>USERATTRIBUTEINCLUDES</code> 函数。</td></tr></tbody></table>

### USERATTRIBUTEINCLUDES

**注意**：使用此函数之前，请参见[用于控制和自定义数据访问的用户属性函数](#user_attributes)。有关详细信息，根据您的工作流程，请参见 Embedding API v3 帮助中的[身份验证和嵌入式视图](https://help.tableau.com/current/api/embedding_api/zh-cn/docs/embedding_api_auth.html)、Tableau Cloud [OIDC](https://help.tableau.com/current/online/zh-cn/openid_auth_server_config.htm#user_attributes) 或 [SAML](https://help.tableau.com/current/online/zh-cn/saml_config_site.htm#user_attributes) 主题，或者 Tableau Server [OIDC](https://help.tableau.com/current/server/zh-cn/openid_auth_requirements.htm#user_attributes) 或 [SAML](https://help.tableau.com/current/server/zh-cn/config_saml.htm#user_attributes) 主题。

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>语法</td><td><code>USERATTRIBUTEINCLUDES('attribute_name', 'expected_value')</code></td></tr><tr><td>输出</td><td>布尔值</td></tr><tr><td>定义</td><td><p>如果以下两个条件都成立，则返回 <code>TRUE</code>：</p><ul><li><code>&lt;'attribute_name'&gt;</code> 是传递给 Tableau 的 JWT（通过已连接应用、UAT、OIDC 声明）或 SAML XML 响应的一部分</li><li><code>&lt;'attribute_name'&gt;</code> 值之一等于 <code>&lt;'expected_value'&gt;</code>。</li></ul><p>否则返回 <code>FALSE</code>。</p></td></tr><tr><td>示例</td><td><p>假设“Region”（区域）是 JWT 或 SAML 响应中包含并传递给 Tableau 的用户属性。</p><p>作为工作簿作者，您可以将可视化项设置为根据指定区域筛选数据。在该筛选器中，您可以引用以下计算。</p><pre xml:space="preserve">USERATTRIBUTEINCLUDES('Region', [Region])</pre><p>如果来自西部地区的 User2 访问嵌入式可视化项，Tableau 会检查“Region”（区域）用户属性是否与“[Region]”（区域）字段值之一匹配。如果为 true，可视化项将显示适当的数据。</p><p>当来自北部地区的另一位 User3 访问相同的可视化项时，她无法看到任何数据，因为没有与“[Region]”（区域）字段值匹配的项。</p></td></tr></tbody></table>

## 创建用户计算

用户计算直接对您在 Tableau Server 或 Tableau Cloud 上设置的用户和组起作用。您可以创建用户计算来用作筛选器，以便用户只看到与其相关的数据。

举例来说，如果您有一个类似于如下的地图可视化项，其中显示 48 个美国州的销售额数据，则您可以创建一个用户计算以仅显示与每个用户相关的地图部分，例如区域经理的相关数据与全国经理的相关数据。（全国经理应能够看到全国的数据，而区域经理应该只能看到他们管理的区域的数据）。

全国经理登录后会看到以下可视化项：

![美国填充地图显示了各地区的总销售额。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/userfunctions1.png)

西部区域经理登录后，将只会看到其区域的销售额：

![美国西部的彩色地图，其中加利福尼亚州的销量最高。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/userfunctions2.png)

若要执行所执行功能类似于此示例的用户函数，请执行下面的步骤。

### 开始之前

若要执行此示例的步骤，您必须具有 Tableau Server 或 Tableau Cloud 的访问权限。您还必须是服务器管理员或站点管理员。

### 步骤 1：创建用户和组

1. 登录到 Tableau Server 或 Tableau Cloud。
2. 在 Tableau Server 或 Tableau Cloud 中，添加以下用户：
    
    - Sadie Pawthorne
    - Chuck Magee
    - Fred Suzuki
    - Roxanne Rodriguez
    
    有关详细信息，请参见 Tableau Server 帮助中的[向站点添加用户](http://onlinehelp.tableau.com/current/server/zh-cn/sites_addusers.htm)。
3. 创建一个名为“**National Managers**”（全国经理）的新组。
    
    有关详细信息，请参见 Tableau Server 帮助中的[创建本地组](http://onlinehelp.tableau.com/current/server/zh-cn/groups_create_local.htm)。
4. 将自己添加到“National Managers”（全国经理）组。
    
    有关详细信息，请参见 Tableau Server 帮助中的[向组添加用户](http://onlinehelp.tableau.com/current/server/zh-cn/users_add_group.htm)。

### 步骤 2：创建虚拟化项

1. 打开 Tableau Desktop，并连接到 Tableau 附带的**“Sample - Superstore”**数据源。
2. 在工作区的左下角，单击“数据源”选项卡。
3. 在“数据源”页面上，从左侧的“连接”窗格中，将“People”（人员）工作表拖到联接区域。
4. 单击联接图标，并选择“左侧”。
    
    ![创建左联接。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/user_functions1.gif)
5. 导航到新工作表。
6. 在“**数据**”窗格中的“维度”下，双击“State”（州/省/市/自治区）。
    
    将创建一个地图视图。
7. 从**“数据”**窗格中的“度量”下，将“Sales”（销售额）拖到“标记”卡上的“颜色”。
8. 在“列”功能区上，选择“经度”字段，并按住键盘上的 Ctrl 键（在 Mac 上为 Command 键）复制该字段。将副本拖到“列”功能区上原始字段的右侧。
    
    ![在 Tableau 中创建双轴地图。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/user_functions2.gif)
9. 在“标记”卡上，单击第二个（底部的）“**经度**”选项卡。
10. 从**“数据**”窗格中，将“Region”（区域）拖到“标记”卡上的“颜色”。
    
    右侧的地图视图将更新为新颜色。
    
    ![应用了新调色板的地图视图。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/user_functions3.png)
11. 在“标记”卡上，单击标记类型下拉列表，并选择**“地图”**。
    
    ![已选定“地图”的“标记”卡。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/user_functions4.png)
12. 在“标记”卡上，单击“**颜色**”，并在“不透明度”下将滑块调整到“50%”。
13. 在“标记”卡上，单击第一个“**经度**”选项卡。
14. 在“标记”卡上，单击“颜色”\>“编辑颜色”，然后从调色板下拉列表中选择“**灰色**”。
    
    左侧的地图视图将更新。
    
    ![应用了新调色板的地图视图。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/user_functions5.png)
15. 在“列”功能区上，右键单击右侧的**“经度”**字段，并选择“双轴”。
    
    ![选择了“双轴”的“列”菜单。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/user_functions7.png)

地图如以下所示：

![应用了新列的地图视图。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/user_functions6.png)

### 步骤 3：创建用户计算

1. 选择“分析”\>“创建计算字段”。
2. 在打开的计算编辑器中，执行以下操作：

- 将计算字段命名为“User Filter”（用户筛选器）。
- 输入以下公式：
    
    `[Regional Manager] = USERNAME() OR ISMEMBEROF("National Managers")`
    
    此计算检查某个人员是否包括在“Region (People)”（区域(人员)）字段中，或者某个人员是否包括在“National Managers”（全国经理）组中。如果包括在其中，则该计算返回 true。
- 完成后，单击“确定”。

新的用户计算字段会显示在“数据”窗格中的“维度”下。就像其他字段一样，您可以在一个或多个可视化项中使用该字段。

### 步骤 4：将用户计算添加到“筛选器”功能区

1. 从“数据”窗格中的“维度”下，将“User Filter”（用户筛选器）拖到“筛选器”功能区。
2. 在打开的“筛选器”对话框中，选择“True”，然后单击“确定”。
    
    **注意**：如果您未登录到 Tableau Server 或 Tableau Cloud，则看不到“True”选项。在 Tableau Desktop 中，登录到 Tableau Server 或 Tableau Cloud 以将其选定。有关详细信息，请参见[从 Tableau Desktop 登录 Tableau Server 或 Tableau Cloud](https://help.tableau.com/current/pro/desktop/zh-cn/sign_in_server.htm)。

### 步骤 5：测试计算

1. 在 Tableau Desktop 中工作区的右下角，单击“筛选为用户”下拉列表，并将用户更改为“Sadie Pawthorne”。
    
    地图将更新以仅显示美国的西部区域，因为已在“People”（人员）工作表中将 Sadie 分配到西部区域。
2. 再次选择“筛选为用户”下拉列表，并将用户更改为“Roxanne Rodriguez”。
    
    地图将更新以仅显示美国的中部区域，因为已在“People”（人员）工作表中将 Roxanne 分配到中部区域。
3. 再次选择“筛选为用户”下拉列表，并将用户更改为“Chuck Magee”。
    
    地图将更新以仅显示美国的东部区域，因为已在“People”（人员）工作表中将 Chuck 分配到东部区域。
4. 再次选择“筛选为用户”下拉列表，并将用户更改为“Fred Suzuki”。
    
    地图将更新以仅显示美国的南部区域，因为已在“People”（人员）工作表中将 Fred 分配到南部区域。
5. 再次选择“筛选为用户”下拉列表，并将用户更改回您自己。
    
    地图将更新为显示所有数据，因为您是服务器上“National Managers”（全国经理）组的成员。

当您将视图发布到 Tableau Server 或 Tableau Cloud 时，此行为将保留。未列在“National Managers”（全国经理）组中或“Sample Superstore”数据源的“People”（人员）工作表中的用户只会看到空白可视化项。

## 另请参见

[Tableau 中的函数](https://help.tableau.com/current/pro/desktop/zh-cn/functions.htm)

[Tableau 函数（按类别）](https://help.tableau.com/current/pro/desktop/zh-cn/functions_all_categories.htm)

[Tableau 函数（按字母顺序）](https://help.tableau.com/current/pro/desktop/zh-cn/functions_all_alphabetical.htm)