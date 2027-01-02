---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c684ede0928792475b07f3b279d419ed228df622c71225e8c27afb2db02ff1dd
title: 步骤 2：配置 Data Cloud 并启用 Tableau Next
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/tableau-next/tableau_next_setup_guide_configure_data_cloud.md
canonical_url: https://help.tableau.com/current/tableau-next/zh-cn/tableau_next_setup_guide_configure_data_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c70f5dd5c5558eed4507a4c7adaa911c76176dc6aa21c4e0b1ca8a9887189f98
description: "Step 2 of Tableau Next setup: configure Data 360 and enable Tableau Next."
products:
  - Tableau Next
---
[跳转到主要内容](#main-content)

# 步骤 2：配置 Data Cloud 并启用 Tableau Next

> [!WARNING]
> 
> 自 2025 年 10 月 14 日起，Data Cloud 已更名为 Data 360。在此过渡期间，您可能会在我们的应用程序和文档中看到对 Data Cloud 的引用。虽然名称是新的，但功能和内容保持不变。

**谁来执行此步骤？**具有 Tableau Next 管理员权限集的 Salesforce 管理员或用户。

**关于此步骤：**Tableau Next 使用 Data 360 托管和管理其所有数据。启用和配置后，Data 360 和 Tableau Next 都需要为用户授予其权限集。

**注意：**此步骤仅配置 Data 360，不会添加任何数据。数据是使用 Tableau Next 所必需的，将在本指南的后面部分添加。

## 在 Salesforce 设置中启用 Tableau Next

**为什么：**此步骤将启用 Tableau Next，必须执行此步骤，之后才能添加 Tableau Next 权限、功能和数据。

怎么做

1. 在“Setup”（设置）中的“Quick Find”（快速查找）框中，键入 `Tableau Next`，然后选择“Tableau Next Setups”（Tableau Next 设置）。
2. 启用 Tableau Next。
3. 从 Tableau Next 中，从左下角选择“管理”。
4. 单击“设置”。
5. 打开“测试版连接器”开关。

如果 Tableau Next 已启用，则您组织中的某个人可能已经为 Marketing Cloud 设置了营销绩效。

## 为用户分配 Data 360 和 Tableau Next 权限集

**为什么：**用户需要 Data 360 和 Tableau Next 权限才能访问 Tableau Next 中的数据。不同的 Tableau Next 权限集映射到所需的 Data 360 权限集，并控制用户可以在 Tableau Next 和 Data 360 中执行的操作。在此步骤中，您将为用户分配 Tableau Next 和 Data 360 权限集。

有关这些权限集所需的许可证的信息，请参见 [Tableau Next 权限集和许可证](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm&type=5)。

<table style="width: 100%;border-top-left-radius: ;border-top-right-radius: ;border-bottom-right-radius: ;border-bottom-left-radius: ;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><td style="font-weight: bold;"><span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 权限集</td><td style="font-weight: bold;"><span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 权限集描述</td><td style="font-weight: bold;">Data 360 权限集要求</td></tr><tr><td>Tableau Unmetered 管理员</td><td>在生产环境中允许对 <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 设置的访问权限，以及对 <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 功能的编辑访问权限。访问权限包括未计量的分析见解和代理分析工作负载。</td><td>Data Cloud 架构师</td></tr><tr><td>Tableau Unmetered 平台分析师</td><td>在生产组织中允许对 <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 功能的编辑访问权限。访问权限包括未计量的分析见解和代理分析工作负载。</td><td>Data Cloud 架构师</td></tr><tr><td>Tableau Unmetered 自助服务分析师</td><td>在个人组织中允许对 <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 功能的编辑访问权限，并在生产组织中允许仅查看访问权限。访问权限包括未计量的分析见解和代理分析工作负载。</td><td>Data Cloud 用户</td></tr><tr><td>Tableau Unmetered 自助服务使用者</td><td>允许对 <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 功能的仅查看访问权限。访问权限包括未计量的分析见解和代理分析工作负载。</td><td>Data Cloud 用户</td></tr><tr><td><span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 使用者（未计量）</td><td>用户可以查看 <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 仪表板、工作区和指标。访问权限包括未计量的分析见解和代理分析工作负载。</td><td>Data Cloud 用户</td></tr><tr><td><span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 管理员</td><td>用户可以设置 <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 和分配用户权限，并在生产环境中具有对 <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 功能的编辑访问权限。</td><td>Data Cloud 架构师</td></tr><tr><td><span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 平台分析师</td><td>用户在生产环境中具有 <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 功能的编辑访问权限。</td><td>Data Cloud 架构师</td></tr><tr><td><span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 自助服务分析师</td><td>用户可以查看 <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 仪表板、工作区和指标。</td><td>Data Cloud 用户</td></tr><tr><td><span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 使用者</td><td>用户可以查看 <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 仪表板、工作区和指标。</td><td>Data Cloud 用户</td></tr><tr><td><span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 受限使用者</td><td>用户对 <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> Intelligent Apps 具有只读访问权限。</td><td>Data Cloud 用户</td></tr><tr><td><span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 随附的应用程序</td><td>.用户可以查看预先打包的 <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 分析。</td><td>Data Cloud 用户</td></tr></tbody></table>

怎么做

在分配权限之前，请列出用户，并使用上表确定每个用户需要哪个 Tableau Next 权限集和对应的 Data Cloud 权限集。

1. 从“Setup”（设置）中的“Quick Find”（快速查找）框中，键入 `Users` 并选择“Users”（用户）。
2. 选择一个用户，然后单击“Permission Set Assignments”（权限集分配）。
3. 单击“Edit Assignments”（编辑分配）。
4. 从上表中为该用户选择 Tableau Next 权限集。
5. 选择“Data Cloud 架构师”权限集，然后单击“添加”。
6. 选择“Tableau Next 管理员”或“Tableau Next 受限管理员”权限集，然后单击“Add”（添加）。
7. 保存您的工作。

为列表中的每个用户重复此步骤。

### 按权限集添加用户

如果需要将权限分配给大量用户，您可以一次向权限集中添加多个用户。为此，您需要按用户在 Tableau Next 和 Data 360 中所需的权限集对用户进行分组，然后将这些用户添加到“Tableau Next 平台分析师”和“Data Cloud 架构师”权限集中。

1. 从“Setup”（设置）中的“Quick Find”（快速查找）框中，键入 `Permission`，然后选择“ “权限集”。
2. 选择适当的 Tableau Next 权限集。
3. 单击“Manage Assignments”（管理分配）。
4. 单击“Add Assignments”（添加分配）。
5. 通过选中用户名称旁边的框来选择一个或多个用户。
6. 单击“Assign”（分配）。
7. 为相同的用户再次执行这些步骤，选择适当的 Data Cloud 权限集。

## 您已经完成了！

恭喜！现在，您的 Salesforce 组织中拥有 Data Cloud 和 Tableau Next，以及具有 Data Cloud 和 Tableau Next 权限的用户。您将在后续步骤中将数据添加到 Data Cloud。继续执行下一步，以配置让 Tableau Next 大放异彩的功能。

_继续执行_[步骤 3：启用生成式 AI](https://help.tableau.com/current/tableau-next/zh-cn/tableau_next_setup_guide_enable_gen_ai.htm)

## 资源

- [Data Cloud 权限集](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5)
- [Data 360 中的数据源配置](https://help.salesforce.com/s/articleView?id=data.c360_a_connection_tasks.htm&type=5)
- [Tableau Next 权限集和许可证](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm)以及[为用户分配 Tableau Next 权限集](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_assign_tableau_permset_to_users.htm&type=5)
- 视频：[Tableau Next 管理员设置](https://salesforce.vidyard.com/watch/2uKhbtkYpmmxQ67zkZhGjV)