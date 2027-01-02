---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9d9c4d9094d8e3080e3f2b7ce3970738cdbc116fc34a7395a3eab9fe5a9aafe8
title: 配置服务器范围 SAML
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server/config_saml.md
canonical_url: https://help.tableau.com/current/server/zh-cn/config_saml.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3bba47f215c20b37ff1b055108b5ce5bb3854df8e53e2c70df35d19da4db9d86
description: Configure server-wide SAML so all SSO users authenticate through one SAML identity provider.
---
[跳转到主要内容](#main-content)

# 配置服务器范围 SAML

在希望 Tableau Server 上的所有单点登录 (SSO) 用户通过单一 SAML 身份提供程序 (IdP) 进行身份验证时配置服务器范围 SAML，或作为第一步在多站点环境中配置特定于站点的 SAML。

如果配置了服务器范围 SAML 并已准备好配置站点，请参见[配置特定于站点的 SAML](https://help.tableau.com/current/server/zh-cn/saml_site_specific.htm)。

我们提供的 SAML 配置步骤假设：

- 您熟悉用于在 Tableau Server 上配置 SAML 身份验证的选项，如[SAML](https://help.tableau.com/current/server/zh-cn/saml.htm)主题中所述。
- 您已经验证了您的环境符合 [SAML 要求](https://help.tableau.com/current/server/zh-cn/saml_requ.htm)，并获得了这些要求中描述的 SAML 证书文件。

## 开始之前

作为灾难恢复计划的一部分，我们建议将证书和 IdP 文件的备份保留在 Tableau Server 外的安全位置。您上传到 Tableau Server 的 SAML 资产文件将由客户端文件服务存储并分发到其他节点。但是，这些文件不会以可恢复格式存储。请参见[Tableau Server 客户端文件服务](https://help.tableau.com/current/server/zh-cn/server_process_cfs.htm)。

**注意：**如果为 SSL 使用相同的证书文件，您可以选择使用现有证书位置用于配置 SAML，并在此过程中稍后下载 IdP 元数据文件时将其添加到该目录。有关详细信息，请参见 SAML 要求中的[为 SAML 使用 SSL 证书和密钥文件](https://help.tableau.com/current/server/zh-cn/saml_requ.htm#Cert_Name)。

如果在群集中运行 Tableau Server，则在启用 SAML 时，将跨各个节点上自动分发 SAML 证书、密钥和元数据文件。

此过程要求您将 SAML 证书上载到 TSM，以便在服务器配置中正确存储和分发这些证书。在此过程中，运行 TSM Web 界面的本地计算机上的浏览器必须能够使用 SAML 文件。

如果已经按照上一节中建议的方式将收集并将 SAML 文件保存到 Tableau Server，请从在其中复制文件的 Tableau Server 计算机中运行 TSM Web 界面。

如果您正从其他计算机运行 TSM Web 界面，则需要在继续之前以本地方式复制所有 SAML 文件。在进行下面的过程时，浏览到本地计算机上的文件以将它们上载到 TSM。

1. 在浏览器中打开 TSM：
    
    https://<tsm-computer-name>:8850。有关详细信息，请参见[登录到 Tableau 服务管理器 Web UI](https://help.tableau.com/current/server/zh-cn/sign_in_tsm.htm)。
2. 在“配置”选项卡上，选择“用户身份和访问”，然后选择“身份验证方法”选项卡。
    
    ![Tableau 服务管理器用户身份验证设置](/tableau/current/zh-cn/server/zh-cn/Img/tsm-ui-user-auth.png "图像")
3. 对于“身份验证方法”，选择“SAML”。
4. 在出现的“SAML”部分，完成 GUI 中的步骤 1，同时输入以下设置（还不要选中复选框来为服务器启用 SAML）。
    
    - Tableau Server 返回 URL － Tableau Server 用户将访问的 URL，例如 https://tableau-server。
        
        不支持使用 https://localhost 或结尾有斜杠的 URL（例如，http://tableau\_server/）。
    - SAML 实体 ID — 向 IdP 唯一标识您的 Tableau Server 安装的实体 ID。
        
        可以在此处再次输入您的 Tableau Server URL。如果打算稍后启用特定于站点的 SAML，此 URL 还充当每个站点的唯一 ID 的基础。
    - SAML 证书和密钥文件 — 单击“选择文件”上载其中每个文件。
        
        如果使用 PKCS#8 密码保护的密钥文件，则必须使用 TSM CLI 输入密码：
        
        `tsm configuration set -k wgserver.saml.key.passphrase -v <passphrase>`
        
        在提供了 GUI 中的步骤 1 所需的信息之后，GUI 中的步骤 2 的“下载 XML 元数据文件”按钮将变为可用。
5. 现在选中 GUI 中的步骤 1 上方的“为服务器启用 SAML 身份验证”复选框。
6. 完成其余 SAML 设置。
    
    1. 对于步骤 2 和步骤 3，在 Tableau Server 和 IdP 之间交换元数据。（您可能需要在此处查阅 IdP 的文档。）
        
        选择“下载 XML 元数据文件”，并指定文件位置。
        
        如果要使用 AD FS 配置 SAML，您可以返回到“在 Tableau Server 上使用 AD FS 配置 SAML”的[步骤 3：配置 AD FS 以接受来自 Tableau Server 的登录请求](https://help.tableau.com/current/server/zh-cn/saml_config_adfs_server.htm#step3-config-adfs)。
        
        对于其他 IdP，转到您的 IdP 帐户，以将 Tableau Server 添加到其应用程序（作为服务提供程序），并根据情况提供 Tableau 元数据。
        
        按照 IdP 的网站或文档中的说明进行操作，下载 IdP 的元数据。将 .xml 文件保存到包含 SAML 证书和密钥文件的同一位置。例如：
        
        `C:\Program Files\Tableau\Tableau Server\SAML\idp-metadata.xml`
    2. 返回到 TSM Web UI。对于 GUI 中的步骤 4，输入 IdP 元数据文件的路径，然后单击“选择文件”。
        
        ![突出显示了您在其中上载 SAML IDP 元数据的 TSM UI 区域的屏幕快照](/tableau/current/zh-cn/server/zh-cn/Img/saml_config_upload_idp_metadata.png)
    3. 对于步骤 5，在某些情况下，您可能需要更改 Tableau Server 配置中的断言值，以匹配 IdP 传递的断言名称。
        
        您可以在 IdP 的 SAML 配置中找到断言名称。如果从 IdP 传递了不同的断言名称，则您必须更新 Tableau Server 以使用同一断言值。
        
        **提示：**“断言”是关键 SAML 组件，而映射断言的概念起初可能难以捉摸。将这一概念放在表格式数据的上下文中可能有所帮助，在该上下文中，断言（属性）名称相当于表中的列标题。您输入该“标题”名称，而不是可能出现在该列中的值的示例。
    4. 对于步骤 6，选择要在其中为用户提供单点登录体验的 Tableau 应用程序。
        
        **注意：**运行 Tableau Mobile 应用版本 19.225.1731 及更高版本的设备会忽略用于禁用移动访问的选项。若要为运行这些版本的设备禁用 SAML，请在 Tableau Server 上禁用 SAML 作为客户端登录选项。
    5. 对于 SAML 注销重定向，如果 IdP 支持单点注销 (SLO)，请输入希望在用户注销后将其重定向到的页面（相对于您为 Tableau Server 返回 URL 输入的路径）。
    6. （可选）对于步骤 7，执行以下操作：
        
        - 为 `AuthNContextClassRef` 属性添加逗号分隔值。有关如何使用此属性的详细信息，请参见[SAML 兼容性注意事项和要求](https://help.tableau.com/current/server/zh-cn/saml_requ.htm#compatibility)。
        - 如果不将域作为用户名的一部分发送，则指定域属性（即，`domain\username`）。有关详细信息，请参见 [运行多个域时](https://help.tableau.com/current/server/zh-cn/saml_requ.htm#multiple_domains)。
    7. （可选）对于步骤 8，选中“在 SAML 身份验证期间启用用户属性捕获”复选框。有关用户属性的详细信息，请参见[使用用户属性自定义和控制数据访问](#user_attributes)。
        
        ![](/tableau/current/zh-cn/server/zh-cn/Img/tsm_ui_saml_user_attributes.png)
7. 输入配置信息后，单击“保存待处理的更改”。
8. 单击页面顶部的“待定更改”：
    
    ![指示有待定更改的 Tableau Server Manager 工具栏。](/tableau/current/zh-cn/server/zh-cn/Img/tsm-ui-pending-changes-btn.png)
9. 单击“应用更改并重新启动”。

### 开始之前

在开始之前，请执行以下操作：

- 转到 IdP 的网站或应用程序，并导出 IdP 的元数据 XML 文件。
    
    确认您从 IdP 获得的元数据 XML 是否包括绑定设置为 `HTTP-POST` 的 SingleSignOnService 元素，如以下示例中所示：
    
    `<md:SingleSignOnService Binding="urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" Location="https://SERVER-NAME:9031/idp/SSO.saml2"/>`

- 收集证书文件并将其放在 Tableau Server 上。
    
    在 Tableau Server 文件夹中，创建一个名为 SAML 的新文件夹，并将 SAML 证书文件的副本放在该文件夹中。例如：
    
    `C:\Program Files\Tableau\Tableau Server\SAML`
    
    这是建议的位置，因为运行 Tableau Server 的用户帐户具有访问此文件夹的必要权限。

### 步骤 1：配置返回 URL、SAML 实体 Id，并指定证书和密钥文件

1. 打开命令提示符 shell，并为服务器配置 SAML 设置（将占位符值替换为您的环境路径和文件名）。
    
    `tsm authentication saml configure --idp-entity-id https://tableau-server --idp-metadata "C:\Program Files\Tableau\Tableau Server\SAML\<metadata-file.xml>" --idp-return-url https://tableau-server --cert-file "C:\Program Files\Tableau\Tableau Server\SAML\<file.crt>" --key-file "C:\Program Files\Tableau\Tableau Server\SAML\<file.key>"`
    
    有关详细信息，请参见 `[tsm authentication saml configure](https://help.tableau.com/current/server/zh-cn/cli_authentication_tsm.htm#tsm-auth-saml-config)`。
2. 如果使用通过密码保护的 PKCS#8 密钥，请按如下方式输入密码：
    
    `tsm configuration set -k wgserver.saml.key.passphrase -v <passphrase>`
3. 如果尚未在 Tableau Server 上启用 SAML；例如，您是第一次配置它，或者您已经禁用它，请立即启用它：
    
    `tsm authentication saml enable`
4. 应用更改：
    
    `tsm pending-changes apply`
    
    如果待定更改需要重新启动服务器，`pending-changes apply` 命令将显示一个提示，告知您将进行重新启动。即使服务器已停止，此提示也会显示，但在这种情况下不会重新启动。您可以使用 `--ignore-prompt` 选项隐藏提示，但这样做不会改变重新启动行为。如果更改不需要重新启动，则会在不提示的情况下应用更改。有关详细信息，请参见[tsm pending-changes apply](https://help.tableau.com/current/server/zh-cn/cli_pending-changes.htm#pending-changes-apply)。

### 步骤 2：生成 Tableau Server 元数据并配置 IdP

1. 运行以下命令为 Tableau Server 生成所需的 XML 元数据文件。
    
    `tsm authentication saml export-metadata -f <file-name.xml>`
    
    您可以指定一个文件名，或者省略 `-f` 参数来创建一个名为 `samlmetadata.xml` 的默认文件。
2. 在您的 IdP 网站上或在其应用程序中：
    
    - 添加 Tableau Server 作为服务提供程序。
        
        有关如何执行此操作的信息，请参阅 IdP 的文档。在将 Tableau Server 配置为服务提供程序的过程中，您将导入通过 `export-metadata` 命令生成的 Tableau Server 元数据文件。
    - 确认您的 IdP 使用 username 作为属性来验证用户。

### 步骤 3：匹配断言

在某些情况下，您可能需要更改 Tableau Server 配置中的断言值，以匹配 IdP 传递的断言名称。

您可以在 IdP 的 SAML 配置中找到断言名称。如果从 IdP 传递了不同的断言名称，则您必须更新 Tableau Server 以使用同一断言值。

**提示：**“断言”是关键 SAML 组件，而映射断言的概念起初可能难以捉摸。将这一概念放在表格式数据的上下文中可能有所帮助，在该上下文中，断言（属性）名称相当于表中的列标题。您输入该“标题”名称，而不是可能出现在该列中的值的示例。

下表显示默认断言值以及存储该值的配置键。

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 33%;"><col style="width: 33%;"><col style="width: 34%;"></colgroup><tbody><tr><th>断言</th><th>默认值</th><th>键</th></tr><tr><td>Username</td><td><code>username</code></td><td><code>wgserver.saml.idpattribute.username</code></td></tr><tr><td>Display name</td><td><code>displayName</code></td><td><p>Tableau 不支持此属性类型。</p></td></tr><tr><td>Email</td><td><code>email</code></td><td><p>Tableau 不支持此属性类型。</p></td></tr><tr><td>Domain</td><td>（默认情况下未映射）</td><td><code>wgserver.saml.idpattribute.domain</code></td></tr></tbody></table>

若要更改给定值，请使用相应的键值对运行 `tsm configuration set` 命令。

例如，若要将 `username` 断言更改为值 `name`，请运行以下命令：

`tsm configuration set -k wgserver.saml.idpattribute.username -v name`

`tsm pending-changes apply`

或者，您可以使用 `[tsm authentication saml map-assertions](https://help.tableau.com/current/server/zh-cn/cli_authentication_tsm.htm#TSMmap_assertions)` 命令更改给定值。

例如，若要将域断言设置为名为 `domain` 的值，并将其值指定为“example.myco.com”，请运行以下命令：

`tsm authentication saml map-assertions --domain example.myco.com`

`tsm pending-changes apply`

### 可选：禁止客户端类型使用 SAML

默认情况下，Tableau Desktop 和 Tableau Mobile 应用均允许 SAML 身份验证。

如果您的 IdP 不支持此功能，您可以使用以下命令为 Tableau 客户端禁用 SAML 登录。

`tsm authentication saml configure --desktop-access disable`

`tsm authentication saml configure --mobile-access disable`

**注意：**运行 Tableau Mobile 应用版本 19.225.1731 及更高版本的设备会忽略 `--mobile-access disable` 选项。若要为运行这些版本的设备禁用 SAML，请在 Tableau Server 上禁用 SAML 作为客户端登录选项。

`tsm pending-changes apply`

### 可选：添加 AuthNContextClassRef 值

为 `AuthNContextClassRef` 属性添加逗号分隔值。有关如何使用此属性的详细信息，请参见[SAML 兼容性注意事项和要求](https://help.tableau.com/current/server/zh-cn/saml_requ.htm#compatibility)。

若要设置此属性，请运行以下命令：

`tsm configuration set -k wgserver.saml.authcontexts -v <value>`

`tsm pending-changes apply`

## 测试配置

1. 在 Web 浏览器中，打开一个新页面或标签，并输入 Tableau Server URL。
    
    ![空白的 Web 浏览器窗口在地址栏中显示“http://tableau\_server”。](/tableau/current/zh-cn/server/zh-cn/Img/saml_browser.png)
    
    浏览器会将您重定向到 IdP 的登录表单。
2. 输入您的单点登录用户名和密码。
    
    ![SAML 登录对话框，其中包含用户名和密码字段。](/tableau/current/zh-cn/server/zh-cn/Img/saml_idp_signon.png)
    
    IdP 将验证您的凭据，并将您重定向回 Tableau Server 开始页面。

## 使用用户属性自定义和控制数据访问

用户属性是组织定义的用户元数据。在典型的基于属性的访问控制 (ABAC) 授权模型中，用户属性可用于确定访问权限。用户属性可以是用户配置文件的任何方面，包括工作角色、部门成员身份、管理级别等。它们还可能与运行时用户上下文相关联，例如用户的登录位置或他们的语言首选项。

通过在工作流中包含用户属性，您可以通过数据访问和个性化来控制和自定义用户体验。

- **数据访问**：用户属性可用于实施数据安全策略。这可以确保用户只能看到他们有权查看的信息。
- **个性化**：通过传递位置和角色等用户属性，可以自定义内容以仅显示与访问内容的用户相关的信息，从而使他们能够更轻松地找到所需的信息。

**传递用户属性的步骤摘要**

在工作流中启用用户属性的过程总结为以下步骤：

1. 启用用户属性设置
2. 在断言中包括用户属性
3. 确保内容作者包括用户属性函数和相关筛选器
4. 查看内容

### 步骤 1：启用用户属性设置

出于安全目的，仅当服务器管理员启用用户属性设置时，才会在身份验证工作流中验证用户属性。

1. 在浏览器中打开 TSM：
    
    https://<tsm-computer-name>:8850。有关详细信息，请参见[登录到 Tableau 服务管理器 Web UI](https://help.tableau.com/current/server/zh-cn/sign_in_tsm.htm)。
2. 在“配置”选项卡上，选择“用户身份和访问”\>“身份验证方法”。
3. 在“身份验证方法”下的下拉菜单中，选择“SAML”。
4. 在**“步骤 8”**下，选中“在 SAML 身份验证期间启用用户属性捕获”复选框。
5. 完成后，执行以下操作：
    
    1. 单击“保存未完成的更改”。
    2. 单击页面顶部的“待定更改”按钮。
    3. 单击“应用更改并重新启动”。

### 步骤 2：在断言中包括用户属性

请确保断言包含用户属性。

**注意：**SAML 响应中的属性受 4096 个字符限制的约束，但 `scp` 或 `scope` 属性除外。如果响应中的属性（包括用户属性）超过此限制，Tableau 将移除这些属性并改为传递 `ExtraAttributesRemoved` 属性。然后，内容作者可以使用 `ExtraAttributesRemoved` 属性创建一个计算，以确定在检测到该属性后如何向用户显示内容。

**示例**

假设您有一名员工 Fred Suzuki，他是南部区域的经理。您需要确保，当 Fred 审阅报告时，他只能看到南部区域的数据。在这种情况下，您可能会在 SAML 响应中包括 Region 用户属性，如下例所示。

<saml:Assertion xmlns:saml="urn:oasis:names:tc:SAML:2.0:assertion"
	<saml;Issuer">https://myidp.okta.com/saml</saml:Issuer">
   <saml;Subject">
	  <saml:NameId Format="urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress"fsuzuki@example.com</saml:NameID">
   <saml:AttributeStatement xmlns:saml="urn:oasis:names:tc:SAML:2.0:assertion">
  		<saml:Attribute Name="Region" NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:unspecified">
  			<saml:AttributeValue">South</saml:AttributeValue">
    	</saml:Attribute">
   </saml:AttributeStatement">
</saml:Assertion">

### 步骤 3：确保内容作者包括属性函数

确保内容作者包括用户属性函数和相关筛选器，以控制哪些数据可以显示在其内容中。为了确保将用户属性断言传递给 Tableau，内容必须包含以下用户属性函数之一：

- `USERATTRIBUTE('attribute_name')`
- `USERATTRIBUTEINCLUDES('attribute_name', 'expected_value')`

内容作者使用的函数取决于用户属性是预期返回单个值还是多个值。有关这些函数及其示例的详细信息，请参见 Tableau 帮助中的[用户函数](https://help.tableau.com/current/pro/desktop/zh-cn/functions_functions_user.htm#user_attributes)。

**注意：**

- 在 Tableau Desktop 或 Tableau Cloud 中进行制作时，无法预览包含这些函数的内容。函数将返回 NULL 或 FALSE 。为确保用户函数按预期工作，我们建议作者在提供内容后查看函数。
- 为了确保内容按预期呈现，内容作者可以考虑包括一个使用 `ExtraAttributesRemoved` 执行以下操作的计算：1) 检查此属性，以及 2) 如果检查到该属性，则确定如何处理该内容，例如显示一条消息。Tableau 只会在 SAML XML 中的属性超过 4096 个字符时添加 `ExtraAttributesRemoved` 属性并移除所有其他属性（ `scp` 或 `scope` 除外）。这是为了确保最佳性能并遵守存储限制。

**示例**

继续上面的[步骤 2：在断言中包括用户属性](#step_pass_user_attribute)中介绍的示例，若要将“Region”用户属性断言传递给工作簿，作者可以包括 `USERATTRIBUTEINCLUDES`。例如，`USERATTRIBUTEINCLUDES('Region', [Region])`，其中“Region”是用户属性，\[Region\] 是数据中的一列。使用新计算，作者可以创建一个包含经理和销售额数据的表。添加计算后，工作簿将按预期返回“False”值。

![](/tableau/current/zh-cn/server/zh-cn/Img/uaf_calc_view.png)

若要在嵌入式工作簿中仅显示与南部区域关联的数据，作者可以创建一个筛选器并对其进行自定义，以便在南部区域为“True”时显示值。应用筛选器后，工作簿将按预期变为空白，因为函数返回“False”值，并且筛选器自定义为仅显示“True”值。

![](/tableau/current/zh-cn/server/zh-cn/Img/uaf_filter_view.png)

### 步骤 4：查看内容

查看和验证内容。

**示例**

为了结束上述[步骤 3：确保内容作者包括属性函数](#step_include_uaf)中的示例，您可以看到视图中的销售额数据是针对 Fred Suzuki 自定义的，因为他的用户上下文是南部区域。

![](/tableau/current/zh-cn/server/zh-cn/Img/uaf_embedded_view_south.png)

工作簿中所代表区域的经理应会看到与其区域关联的值。例如，来自西部区域的 Sawdie Pawthorne 会看到特定于她所在区域的数据。

![](/tableau/current/zh-cn/server/zh-cn/Img/uaf_embedded_view_west.png)

工作簿中未显示其区域的经理将看到空白工作簿。

### 已知问题和限制

使用用户属性函数时应考虑一些已知问题和限制。