---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3a2e69310735a3673ccd5273c115df5402fabc78984ccf75b021f60e3973a567
title: 管理內容所有權
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/owner.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/owner.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e268c2caec4d571b35b4ee35dc11b8b6f01f33040825ec1ce312e31a2e8b83f8
description: Manage and change content ownership for data sources, workbooks, flows, and projects.
---
[跳至主要內容](#main-content)

# 管理內容所有權

當您在 Tableau Server 上發佈資料來源、工作簿或流程，或建立專案時，您會成為其_擁有者_。內容所有人、具有適當網站角色的專案主管或管理員可以變更內容資產的所有權。在重新指派所有權後，原來的所有者將不具有與該項的特殊聯絡，並且他們能否存取該項由他們對於專案或該特定項的使用權限確定。

## 誰可以按內容類別型變更所有權或被授予所有權

您能否變更所有權或能否向您授予所有權取決於您的使用權限以及您與內容資產的關係，如下表中所述。

**附註：**只有某些網站角色才具有完全專案主管存取權限。有關資訊，請參閱[專案級管理](https://help.tableau.com/current/server-linux/zh-tw/projects.htm#project-admin)。

<table class="simple-table"><colgroup><col style="width: 30%;" title="1"><col style="width: 30%;" title="2"><col style="width: 40%;" title="2"></colgroup><tbody><tr><td><b>內容資產類型</b></td><td><b>誰可以變更所有權</b></td><td><b>可以向誰授予所有權</b></td></tr><tr><td><p><strong>頂層專案</strong></p></td><td><ul><li>伺服器管理員<sup>1</sup></li><li>網站管理員</li></ul></td><td><ul><li>伺服器管理員</li><li>網站管理員</li><li><span class="mc-variable Variables.siterole-author variable">Creator</span></li><li>Explorer (可發佈)</li></ul></td></tr><tr><td><p><strong>子（巢狀）專案</strong></p></td><td><ul><li>伺服器管理員</li><li>網站管理員</li><li>專案擁有者</li></ul></td><td><p>任何管理者或所有者, <i>不包括 </i><span class="mc-variable Variables.sku-explorer variable">Explorer</span> 與 <span class="mc-variable Variables.siterole-basic variable">Viewer</span>。</p></td></tr><tr><td><strong>工作簿和資料來源</strong><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p></td><td><ul><li>伺服器管理員</li><li>網站管理員</li><li>工作簿或資料來源所有者</li><li>包含項目專案的專案主管或擁有者</li></ul></td><td><ul><li>伺服器管理員</li><li>網站管理員</li><li><span class="mc-variable Variables.siterole-author variable">Creator</span></li><li>Explorer (可發佈)</li></ul></td></tr><tr><td><strong>指標</strong> (Tableau Cloud 的舊指標功能於 2024 年 2 月在 Tableau Cloud 和 Tableau Server 版本 2024.2 中已淘汰。有關詳情，請參閱<a href="https://help.tableau.com/current/online/zh-tw/metrics_create.htm">建立指標並進行疑難排解（已淘汰）</a>。)</td><td><ul><li>伺服器管理員</li><li>網站管理員</li><li>指標擁有者</li><li>包含項的專案的專案主管或所有者</li></ul></td><td><p>站台的任何管理員或使用者，<i>不包括 </i><span class="mc-variable Variables.sku-explorer variable">Explorer</span> 與 <span class="mc-variable Variables.siterole-basic variable">Viewer</span>。</p></td></tr><tr><td><strong>流程</strong><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p></td><td><ul><li>伺服器管理員</li><li>網站管理員</li><li>流程擁有者（2025.2 及更高版本）</li></ul></td><td><ul><li><p>伺服器管理員</p></li><li><p>網站管理員</p></li><li><p><span class="mc-variable Variables.siterole-author variable">Creator</span></p></li></ul><p class="note"><b>附註</b>：在版本 2025.1 及更早版本中，伺服器和站台管理員只能將擁有者變更為自己。</p></td></tr><tr><td><strong>資料角色</strong><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p></td><td><ul><li>伺服器管理員</li><li>網站管理員</li><li>資料角色擁有者</li><li>包含項目專案的專案主管或擁有者</li></ul></td><td><p>網站的任何管理員或使用者（不包括 <span class="mc-variable Variables.sku-explorer variable">Explorer</span> 與 <span class="mc-variable Variables.siterole-basic variable">Viewer</span>）。</p></td></tr><tr><td><strong>集合</strong></td><td><ul><li>伺服器管理員</li><li>網站管理員</li><li>集合擁有者</li></ul></td><td><ul><li>伺服器管理員</li><li>網站管理員</li><li><span class="mc-variable Variables.siterole-author variable">Creator</span></li><li><span class="mc-variable Variables.sku-explorer variable">Explorer</span></li><li><span class="mc-variable Variables.siterole-basic variable">Viewer</span></li></ul></td></tr><tr><td><strong>虛擬連線</strong><sup>2</sup></td><td><ul><li>伺服器管理員</li><li>網站管理員</li><li>虛擬連線所有者</li></ul></td><td><ul><li>伺服器管理員</li><li>網站管理員</li><li>Creator</li></ul></td></tr></tbody></table>

1「伺服器管理員」網站角色僅適用於 Tableau Server；不適用於 Tableau Cloud。

2 虛擬連線需要 資料管理。有關詳情，請參閱[關於 資料管理](https://help.tableau.com/current/server-linux/zh-tw/dm_overview.htm)。請注意，要編輯虛擬連線，必須擁有資料庫認證。

## 變更內容所有權的注意事項

- 在從 Tableau Server 中移除使用者之前，請確保使用者未擁有任何內容資產。
    - 如果使用者確實擁有內容，您必須首先重新指派這些資產的所有權，然後才能刪除使用者。否則，這些使用者的網站角色將設定為「未授權」，但不會刪除使用者，並且只有管理員才能對該內容執行特定動作。將使用者的站台角色設定為「未授權」或刪除使用者之前，請重新指派具有內嵌認證的工作簿或資料來源的所有權。
    - 若變更包含内嵌認證的工作簿、資料來源或流程的所有權，以連線到完整資料，則内嵌認證將被刪除，並且需要重新進行驗證才能連線。
    
    **附註：**這不適用於使用受管理的金鑰鏈的內嵌認證。在這些情況下，即使擁有權發生變更，認證也會保留。
    
    與已發佈資料來源的連線使用原始流程擁有者進行驗證，並根據其權限進行授權。新擁有者需要對該資料來源具有必要的讀取/寫入權限。否則，流程在嘗試連線或寫入資料來源時將會失敗。
    
    - 流程輸入或輸出資料來源的所有權可能也需要轉移給新的擁有者，或者他們對資料來源的權限可能需要更新。
    - 可透過在 Tableau Server 上編輯連線資訊來更新內嵌認證。有關詳細資訊,請參閱[編輯連線](https://help.tableau.com/current/server-linux/zh-tw/connections_modify.htm)。對於流程，可以在 Tableau Prep Web 製作中開啟和編輯流程，然後使用新認證重新發佈流程。
- 只能轉移已發佈流程的所有權。無法變更流程草稿的所有權。
- 如果未將使用權限鎖定到專案，請確保您為其授予所有權的使用者瞭解您的使用權限準則，或者您在變更所有權時要考慮使用權限。在未鎖定的專案中，內容所有人預設情況下可對其內容設定使用權限。有關詳情，請參閱[權限](https://help.tableau.com/current/server-linux/zh-tw/permissions.htm#LockProject)。
- 雖然可以將指標的擁有者變更為具有 Viewer 或 Explorer 網站角色的使用者，但不建議這樣做，因為這樣做會導致指標重新整理暫停。重新整理、覆寫或刪除指標需要 Creator 或 Explorer (可發佈) 網站角色。

## 變更內容資源的擁有者

1. 登入 Tableau Server Web 環境，然後從巡覽功能表中選取探索。
2. 巡覽到您想分配給其他人的內容。
    - 若要重新指派多個相同類型的內容，例如多個工作簿，請從下拉式功能表中選取內容類型。
    - 若要在同一專案中重新指派多個項目，請巡覽到該專案。
        
        如果您不確定尋找子專案的位置，請顯示篩選，然後選取「顯示所有專案」。
    - 若要重新指派具有相同擁有者的多個內容項目，請在使用者頁面上找到該使用者。
3. 選取您想再次分配的項目，然後選取「動作」\>**「變更所有者」**。
    
    您看到的其他功能表命令將取決於內容類型。
    
    ![](/tableau/current/zh-tw/server-linux/zh-tw/Img/owner_wkbks_change.png)
4. 鍵入使用者的名稱或從清單中選取使用者。
    
    ![變更所選工作簿和流程擁有者的表單。](/tableau/current/zh-tw/server-linux/zh-tw/Img/owner_change_256.png)
5. 選取**「變更所有者」**。