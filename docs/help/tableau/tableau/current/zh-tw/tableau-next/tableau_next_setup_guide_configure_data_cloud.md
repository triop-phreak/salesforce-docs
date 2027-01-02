---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c774808f2d10f2dd04d6f7c1718aec12cf5f1655d08c8c23e841b2a28c1c18ce
title: 步驟 2：設定 Data Cloud 並啟用 Tableau Next
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/tableau-next/tableau_next_setup_guide_configure_data_cloud.md
canonical_url: https://help.tableau.com/current/tableau-next/zh-tw/tableau_next_setup_guide_configure_data_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bda8c9d6679e9cf0e20e0a22c86bc84a4d4bdd482f61389fe5f30c1c47bf4ddc
description: "Step 2 of Tableau Next setup: configure Data 360 and enable Tableau Next."
products:
  - Tableau Next
---
[跳至主要內容](#main-content)

# 步驟 2：設定 Data Cloud 並啟用 Tableau Next

> [!WARNING]
> 
> 自 2025 年 10 月 14 日起，Data Cloud 已更名為 Data 360。在此過渡期間，您可能會在我們的應用程式和文件中看到對 Data Cloud 的引用。雖然名稱已變更，但功能和內容保持不變。

**誰執行此步驟？**Salesforce 管理員或具有 Tableau Next 管理員權限集的使用者。

**關於此步驟：**Tableau Next 使用 Data 360 來託管和管理其所有資料。啟用並設定後，Data 360 和 Tableau Next 都需要為使用者提供其權限集。

**附註：**此步驟僅設定 Data 360，不新增任何資料。資料是使用 Tableau Next 所必需的，將在本指南的後續部分中新增。

## 在 Salesforce 設定中啟用 Tableau Next

**原因：**此步驟會開啟 Tableau Next，在新增 Tableau Next 權限、功能和資料前必須執行此步驟。

如何完成

1. 在「設定」的「快速尋找」方塊中，輸入 `Tableau Next`，然後選取Tableau Next設定。
2. 開啟 Tableau Next。
3. 在 Tableau Next 中，從左下角選擇管理。
4. 按一下 \[設定\]。
5. 開啟測試版連接器開關。

若已啟用 Tableau Next，則可能是您組織中的某人已為 Marketing Cloud 設定了行銷效能。

## 為使用者指派 Data 360 和 Tableau Next 權限集

**原因：**使用者需要 Data 360 和 Tableau Next 權限才能存取 Tableau Next 中的資料。不同的 Tableau Next 權限集會對應到所需的 Data 360 權限集，並控制使用者在 Tableau Next 和 Data 360 中可以執行的動作。在此步驟中，您將為使用者指派 Tableau Next 和 Data 360 權限集。

有關這些權限集所需的授權的資訊，請參閱[Tableau Next權限集和授權](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm&type=5)。

<table style="width: 100%;border-top-left-radius: ;border-top-right-radius: ;border-bottom-right-radius: ;border-bottom-left-radius: ;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><td style="font-weight: bold;"><span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 權限集</td><td style="font-weight: bold;"><span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 權限集說明</td><td style="font-weight: bold;">Data 360 權限集要求</td></tr><tr><td>Tableau 不限流量管理員</td><td>允許存取 <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 設定並編輯對生產環境中 <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 功能的存取權限。存取權限包括不計量的分析見解和代理式分析工作負載。</td><td>Data Cloud 架構師</td></tr><tr><td>Tableau 不限流量平台分析師</td><td>允許編輯對生產組織中 <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 功能的存取權限。存取權限包括不計量的分析見解和代理式分析工作負載。</td><td>Data Cloud 架構師</td></tr><tr><td>Tableau 不限流量自助服務分析人員</td><td>允許編輯對個人組織中 <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 功能的存取權限以及生產組織中的僅檢視存取權限。存取權限包括不計量的分析見解和代理式分析工作負載。</td><td>Data Cloud 使用者</td></tr><tr><td>Tableau 不限流量自助服務取用者</td><td>允許對 <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 功能的僅檢視存取權限。存取權限包括不計量的分析見解和代理式分析工作負載。</td><td>Data Cloud 使用者</td></tr><tr><td><span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 取用者（不計量）</td><td>使用者可以檢視 <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 儀表板、工作區和指標。存取權限包括不計量的分析見解和代理式分析工作負載。</td><td>Data Cloud 使用者</td></tr><tr><td><span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 管理員</td><td>使用者可以設定 <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 並 指派使用者權限，以及對生產環境中的 <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 功能具有編輯存取權限。</td><td>Data Cloud 架構師</td></tr><tr><td><span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 平台分析員</td><td>使用者對生產環境中的 <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 功能具有編輯存取權限。</td><td>Data Cloud 架構師</td></tr><tr><td><span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 自助服務分析員</td><td>使用者可以檢視 <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 儀表板、工作區和指標。</td><td>Data Cloud 使用者</td></tr><tr><td><span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 取用者</td><td>使用者可以檢視 <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 儀表板、工作區和指標。</td><td>Data Cloud 使用者</td></tr><tr><td><span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 受限取用者</td><td>使用者對 <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 智慧型應用程式具有唯讀存取權限。</td><td>Data Cloud 使用者</td></tr><tr><td><span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 包含的應用程式</td><td>。使用者可以檢視預先封裝 <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 分析。</td><td>Data Cloud 使用者</td></tr></tbody></table>

如何完成

在指派權限之前，請列出使用者，並使用上表確定每個使用者所需的 Tableau Next 權限集和對應的 Data Cloud 權限集。

1. 從「設定」的「快速尋找」方塊中輸入 `Users` 並選取「使用者」。
2. 選取一位使用者，然後按一下「權限集合指派」。
3. 按一下「編輯指派」。
4. 從上表中為該使用者選取一個 Tableau Next 權限集。
5. 選取「Data Cloud 架構師」權限集合，然後按一下「 新增」。
6. 選取Tableau Next管理員或Tableau Next不計量管理員權限集，然後按一下新增。
7. 儲存您的工作。

對清單中的每位使用者重複此步驟。

### 按權限集合新增使用者

如果需要為大量使用者指派權限，則可以一次向權限集合中新增多位使用者。為此，您需要根據使用者在 Tableau Next 和 Data 360 中所需的權限集對使用者進行分組，然後將這些使用者新增至 Tableau Next 平台分析員和 Data Cloud 架構師權限集中。

1. 在「設定」的「快速尋找」方塊中，鍵入 `Permission`，然後選取 「權限集」。
2. 選取適當的 Tableau Next 權限集。
3. 按一下「管理指派」。
4. 按一下「編輯指派」。
5. 透過勾選一個或多個使用者名稱旁邊的方塊選取他們。
6. 按一下「指派」。
7. 為相同的使用者再次執行這些步驟，同時選取適當 Data Cloud 權限集合。

## 完成！

恭喜！現在，您的 Salesforce 組織中已擁有 Data Cloud 和 Tableau Next，且使用者擁有 Data Cloud 和 Tableau Next 權限。您將在後面的步驟中向 Data Cloud 新增資料。繼續執行下一步，設定可讓 Tableau Next 大放異彩的功能。

_繼續執行_ [繼續執行步驟 3：啟用生成式 AI](https://help.tableau.com/current/tableau-next/zh-tw/tableau_next_setup_guide_enable_gen_ai.htm)

## 資源

- [Data Cloud 權限集合](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5)
- [Data 360 中的資料來源設定](https://help.salesforce.com/s/articleView?id=data.c360_a_connection_tasks.htm&type=5)
- [Tableau Next 權限集與授權](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm)，以及[為使用者指派 Tableau Next 權限集](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_assign_tableau_permset_to_users.htm&type=5)
- 影片： [Tableau Next 管理員設定](https://salesforce.vidyard.com/watch/2uKhbtkYpmmxQ67zkZhGjV)