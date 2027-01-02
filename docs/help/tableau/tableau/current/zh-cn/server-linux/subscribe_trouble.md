---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d5dec37977752ead77c07af045805383a0643b5ade7fe826c1eb1da14027cfc1
title: 订阅疑难解答
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/subscribe_trouble.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/subscribe_trouble.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ff7e65e981dc335941da7966761ad902f690d462292a1becfe4c5bc7d922b4fb
description: Troubleshoot problems with subscription delivery, subscription images, and suspended subscriptions.
---
[跳转到主要内容](#main-content)

# 订阅疑难解答

## "此电子邮件中的视图快照无法正确呈现。”

如果您接收的订阅出现此错误消息，可能是由以下几种原因导致的：

- **缺失凭据**：某些视图在发布时具有嵌入的凭据。如果嵌入式凭据现已过时或视图在重新发布时未包含嵌入式凭据，则您可能会收到以上错误消息。
- **数据库暂时瘫痪**：如果视图具有实时数据库连接，且数据库在生成订阅时暂时瘫痪，则您可能会收到以上错误消息。
- **后台进程超时**：默认情况下，对于视图的呈现，处理订阅的后台进程的每个视图的超时值为 30 分钟。如果呈现视图超过此时间限制，则工作簿中的下一个视图会由于超时而导致作业失败。大部分情况下，此默认时间已经足够。但如果后台进程在处理极大且非常复杂的仪表板，30 分钟可能就不够。您可以检查[非数据提取后台任务](https://help.tableau.com/current/server-linux/zh-cn/adminview_backgrnd_nonextract.htm)管理视图，看看是否出现了这种情况。若要提高超时阈值，请使用 `tsm configuration set` `[subscriptions.timeout](https://help.tableau.com/current/server-linux/zh-cn/cli_configuration-set_tsm.htm#subscriptions_timeout)` 命令。

## 无法在电子邮件中看到图像

为了使内容图像在订阅电子邮件中显示，订阅视图的用户除了“查看”权限外，还必须拥有“下载图像/PDF”权限。有关详细信息，请参见[权限](https://help.tableau.com/current/server-linux/zh-cn/permissions.htm#permissioncapabilities)。

## 看不到扩展程序或 Pulse 对象

在 Tableau Cloud 2026.1 及更高版本中，您可以下载或订阅包含扩展程序或 Pulse 仪表板对象的视图。此功能在 Tableau 2026.3 中进行了扩展，包括新发布工作簿的缩略图、数据通知电子邮件和 REST API 驱动的图像导出。

从 Tableau Server 2026.3.1 开始，此扩展的导出功能可用于 Tableau Server 部署，以支持为包含扩展程序区域的视图生成静态输出。此更新支持生成准确反映扩展程序、Web 区域、数据应用程序和图像对象的静态输出。与 Tableau Cloud 类似，它支持用户下载、订阅、缩略图、数据驱动型通知和 REST API 输出。

在某些情况下，如果未满足兼容性要求，新生成的输出可能仍会将这些基于 Web 的对象呈现为空白。

如果您的 Web 对象为空白，请检查以下兼容性要求：

**扩展程序类型：**

- **Tableau Cloud：**仅支持 Tableau 可信扩展程序（在 Tableau Exchange 中提供）和 Pulse 仪表板对象。如果仪表板使用支持网络的扩展程序，该对象将在订阅图像中显示为空白。
- **Tableau Server：**Pulse 仪表板对象不受支持，并且显示为空白。如果 Tableau Server 可以访问，则支持网络的扩展程序、自托管或合作伙伴托管的扩展程序、网页对象和 Web 图像对象均受支持。如果您的网络策略或防火墙设置阻止访问对象的内容，该对象将显示为空白。请与服务器管理员联系以确认访问权限。

**服务可用性 (Tableau Server)：**订阅中的扩展程序和 Web 内容由 Web 内容快照服务呈现。如果管理员禁用了该服务，这些对象将显示为空白，因为订阅将回退到旧版图像导出。请与您的服务器管理员联系，以确认该服务已启用。

**长时间运行的视图或扩展程序：**当复杂的 Tableau 视图或 Web 呈现的内容需要较长时间加载时，Web 内容快照服务可能会在呈现完成之前捕获图像。这可能会导致快照图像显示加载转圈图标或不完整的区域。为了防止出现此问题，请使用标准的性能故障排除做法来优化视图，以缩短加载时间。

**查看状态：**订阅基于视图的已发布版本或保存的自定义视图来呈现。未保存的更改或选择不会出现在订阅电子邮件中。

**导出文件格式：**扩展程序和 Pulse 对象仅在订阅以图像格式交付时才会呈现，并且 PDF 附件当前不支持这些对象。此外，对于包含扩展程序区域的 REST API 导出，PNG 目前是唯一支持的格式；开发人员应避免为这些导出指定 SVG 格式。

**保存工作簿：**确保在 Web 制作中添加可视化项扩展程序后保存工作簿，以便订阅引擎可以访问新内容。同样，如果较旧的已发布工作簿显示空白缩略图，手动重新发布即可刷新其在 Tableau Cloud 和 Tableau Server 中的缩略图。

## 无法订阅

如果您在 Tableau Server 上可以看到视图并且该视图的右上角有一个订阅图标 (![订阅图标。](/tableau/current/zh-cn/server-linux/zh-cn/Img/subscribe_icon.png))，则您可以订阅该视图。

若要订阅视图，需要正确配置 Tableau Server（请参见[管理订阅](https://help.tableau.com/current/server/zh-cn/subscribe.htm)），并且您订阅的视图必须已嵌入其数据源的凭据或者根本不需要凭据。后一种情况的示例连接到不需要刷新的数据提取的工作簿，或其数据位于发布时工作簿附带的文件中的工作簿。嵌入凭据的步骤在 Tableau Desktop 中执行（有关详细信息，请参见 [Tableau 帮助](https://help.tableau.com/current/pro/desktop/zh-cn/publishing_sharing_authentication.htm)）。

## 没有订阅图标

可以看到视图但无法订阅它。发生此错误的原因是原因有多种：

- **没有计划订阅：**如果没有计划任何订阅或者所有订阅计划已禁用，则订阅图标将不会出现。若要设置订阅计划，请参见[创建或修改计划](https://help.tableau.com/current/server/zh-cn/schedule_manage_create.htm)。
- **视图使用实时数据库连接：**包含实时数据库连接的视图（当您首次单击视图时，将在该视图中提示您输入数据库凭据）不可用于订阅。订阅包括视图（或工作簿）、数据和计划。为了交付视图所需的数据，Tableau Server 需要嵌入式数据库凭据或不需要凭据的数据。至于实时数据库连接，Tableau Server 没有相关凭据，只有单个用户拥有凭据。这就是为什么您只能订阅不需要凭据或已嵌入凭据的视图的原因所在。

- **Tableau Server 配置为使用受信任的身份验证：**如果 Tableau Server 配置为使用受信任的身份验证，您也可能可以看到视图但无法订阅它（没有订阅图标）。有关详细信息，请参见[确保访问订阅](https://help.tableau.com/current/server/zh-cn/subscribe_alert_access.htm)。

- **实时数据库连接使用 OAuth 身份验证**：如果 OAuth 凭据未嵌入实时数据源或与用户密钥链一起保存，或者 OAuth 刷新令牌已过期，则用户可能无法订阅视图。

## 接收的订阅无效或“损坏”订阅

如果除了生产实例，您还配置了 Tableau Server 测试或开发实例上的订阅，请禁用非生产实例上的订阅。在所有实例上将订阅保持为启用状态会导致您用户接收到看起来有效但实际无法运作的订阅，或接收到已在视图或工作簿上取消的订阅。

## 缺少附件

您可以将 PDF 附件添加到订阅中（如果管理员已启用该功能）。如果订阅中缺少 PDF 附件，可能是因为 PDF 的大小超过了电子邮件服务器大小限制或服务器管理员设置的最大大小限制。在 Tableau Server 中，可以通过 tsm configuration 选项 `subscriptions.max_attachment_size_megabytes` 调整订阅的 PDF 附件的最大大小限制。有关详细信息，请参见[配置服务器事件通知](https://help.tableau.com/current/server-linux/zh-cn/email.htm)和[设置订阅站点](https://help.tableau.com/current/server-linux/zh-cn/subscribe.htm)。

从 Tableau 2024.1 开始，您可以使用自己的发送服务器发送电子邮件，这允许您发送最大电子邮件大小为 10MB 的附件。

若要启用此功能，请导航至站点设置，找到“自定义电子邮件通知”部分，然后选中“使用您的 SMTP 服务器”旁边的框。

注意：如果您使用自己的发送服务器，Tableau 将尝试发送包含低于 10MB 限制的附件子集的订阅电子邮件，但不能保证这一点。如果 Tableau 无法发送附件，您将看到一条消息，告知您附件太大而无法发送。

## 挂起的订阅

默认情况下，订阅会在订阅连续五次失败后挂起。若要更改订阅挂起之前可发生的订阅失败阈值次数，请使用 tsm configuration set 选项 `backgrounder.subscription_failure_threshold_for_run_prevention`。此选项设置挂起订阅之前必需的订阅连续失败次数的阈值。这是一项服务器范围设置。

只有服务器管理员可以配置订阅挂起之前订阅失败次数的阈值。有关设置此阈值的信息，请参见[设置订阅服务器](https://help.tableau.com/current/server/zh-cn/subscribe.htm#suspended-subscriptions)。

默认情况下，管理员在订阅挂起时不会收到电子邮件，但可以通过**“我的帐户设置”**选择收到各站点的挂起电子邮件。

### 恢复挂起的订阅

管理员和订阅所有者可通过以下几种方式恢复订阅：

- 通过“内容设置”中的“我的订阅”选项卡
- 通过每个工作簿的“订阅”选项卡
- 通过“任务”下的“订阅”选项卡（仅限服务器管理员）

订阅恢复之后，通知失败计数将恢复为零。下一次订阅评估将在下次计划的评估时进行。

### 无法将订阅频率设置为“数据刷新时”

如果工作簿使用已发布数据提取连接，则可以将订阅设置为在数据提取刷新时运行。创建或修改订阅时，如果工作簿使用以下各项，则您可能不会看到“频率”选项：

- 多个数据提取刷新
- 实时数据连接

## 订阅没有到达（“发送电子邮件时出错。无法向 SMTP 主机发送命令。”)

如果订阅未到达，并且您的 SMTP 服务器使用的是加密 (TLS) 会话，则您可能会在 Windows 事件查看器中看到以上错误。若要将订阅发送到配置了 TLS 的 SMTP 服务器，必须在 Tableau Server 上配置安全的 SMTP。请参见[配置 SMTP 设置](https://help.tableau.com/current/server-linux/zh-cn/config_smtp.htm#conf)。（如果遇到此错误，请注意 Tableau Server 将仍然会指明订阅正在[“非数据提取后台任务”](https://help.tableau.com/current/server/zh-cn/adminview_backgrnd_nonextract.htm)管理视图中发送。）

## 缺少数据质量警告或敏感度标签

在以下情况下，订阅电子邮件中包含数据质量警告和敏感度标签：

- Tableau Server 或 Tableau Cloud 通过 Data Management 获得许可。有关详细信息，请参见[关于 Data Management](https://help.tableau.com/current/server-linux/zh-cn/dm_overview.htm)。
- Tableau Catalog 已启用。有关详细信息，请参见[启用 Tableau Catalog](https://help.tableau.com/current/server-linux/zh-cn/dm_catalog_enable.htm)。
- 在站点设置中，“视图和工作簿订阅中的高可见性数据标签”下的复选框处于选中状态。（在早期版本中，该复选框位于“订阅中的数据质量警告”下。）