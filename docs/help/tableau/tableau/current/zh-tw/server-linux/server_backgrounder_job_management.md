---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 053e5de1bef944ca2060d8f6e7b9d891e90ad75a115e0582579f9760e1551c6c
title: 在 Tableau Server 中管理背景作業
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/server_backgrounder_job_management.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/server_backgrounder_job_management.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b28205539e531a4ad17066e7165d4a07c6ba7afbf3795574c9dc720cbb99db43
description: Manage background jobs, tasks, and statuses in Tableau Cloud.
products:
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 在 Tableau Server 中管理背景作業

在 Tableau Server 中，使用者可以將擷取重新整理、訂閱或流程排程為定期執行。這些排程項目稱為**「工作」**。背景程式處理序會在排定的時間啟動這些工作的唯一執行個體以執行它們。因此，所啟動工作的唯一執行個體稱為**「作業」**。對於透過在 Web 介面中選取**「立即執行」**、以程式設計方式透過 REST API 或 tabcmd 命令手動啟動的執行，也會建立作業。

例如，建立的擷取重新整理工作在上午 9 點執行。這是一項擷取重新整理工作，在每天上午 9 點時將建立作業以便背景程式執行。除了使用者產生的作業之外，背景程式也代表使用者完成多項系統作業，以支援一般 Tableau 工作流程，例如縮圖產生。

執行所有這些作業，意味著背景程式可能會在一天的不同時間使用大量資源。伺服器和網站管理員可以使用「作業管理」功能，取得在其 伺服器或網站中發生之工作的詳細資訊，並對這些工作採取措施以更妥善地管理伺服器資源使用情況。系統作業僅可由系統管理員檢視，因此預設情況下會將其篩選出去。

**「常規」**設定頁面上的**「立即執行」**設定也可讓您透過允許或封鎖使用者手動執行作業來管理資源。預設情況下會選取此選項，以允許使用者手動執行作業。清除此核取方塊可避免使用者手動執行工作。若要深入瞭解如何管理背景程式資源，請參閱 [Tableau Server 背景程式程序](https://help.tableau.com/current/server-linux/zh-tw/server_process_backgrounder.htm)。

巡覽至左側瀏覽功能表的**「現有工作」**功能表，即可存取包含作業相關資訊的「作業」頁面。

**附註：**作業的相關資訊只能由 Server 和 網站管理員檢視。

## 概觀

本主題介紹如何檢視及瞭解「作業」頁面中顯示的資訊。

在頁面頂端是關於過去 24 小時內**「已失敗」**、**「已完成」**、**「已取消」**作業之數目的上層統計資料。對於伺服器管理員，這也包括系統作業。套用篩選程式不會變更這些值。

![在作業篩選器選項上顯示「系統作業」核取方塊。](/tableau/current/zh-tw/server-linux/zh-tw/Img/backgrounder_job_management.png)

對於產生的每個作業，都會有作業 ID、該作業的狀態、優先順序、從中產生作業的工作的類型、與該作業關聯的內容、目前執行時間（若該作業正在進行中）、目前佇列時間（若已排入佇列），以及平均執行時間和平均佇列時間。

在**內容**欄中選取名稱，以前往該內容的頁面。若內容已刪除，**內容**欄不會顯示名稱或連結。與內容無關聯的作業（例如系統作業）會顯示破折號 (-)。

Tableau 會記錄歷史執行和佇列時間，以計算平均執行時間和平均佇列時間。可以使用以下公式將平均執行時間和平均佇列時間計算為加權平均值：（（目前執行時間或佇列時間平均值 x 4）+ 最近執行時間或佇列時間）/ 5。

有關作業及其工作的詳細資訊，請選取「作業 ID」，以開啟工作詳細資料頁面。也可以使用「作業 ID」在管理檢視中尋找作業或查詢[工作群組資料庫](https://tableau.github.io/tableau-data-dictionary/2019.4/data_dictionary.htm)。

> [!IMPORTANT]
> 
> **重要提示：**存在 24 小時的作業或升級至 Tableau Server 2019.4 之前的較新版本作業在**「作業」**頁面上不會有**「平均佇列時間」**、**「平均執行時間」**、**「上次成功執行時間」**，以及**「作業 Creator」**的資料。

### 工作詳細資料

從 版本 2026.3.0開始，**工作詳細資料**頁面會顯示過去 30 天內作業的工作與執行歷程記錄相關的資訊。可以使用此頁面來確認工作是否正在按預期執行。若發生問題，您可以找出作業失敗的原因以及內容擁有者是誰，或是發現重複失敗或佇列時間較長等模式。

可以透過兩種方式從作業頁面開啟**工作詳細資料**頁面：

- 選取「作業 ID」。
- 選取「作業 ID」旁的省略符號，然後選取**檢視詳細資料**。

**附註：**若與作業關聯的內容已刪除，選取「作業 ID」會開啟對話方塊，而不是「工作詳細資料」頁面。

![「工作詳細資料」頁面，顯示工作設定和作業執行歷程記錄表。](/tableau/current/zh-tw/server-linux/zh-tw/Img/task_details.png)

在頁面頂端，可以看到有關工作的資訊：

- **內容**：與工作關聯的內容。選取名稱，以前往內容的頁面。
- **內容擁有者**：擁有內容的使用者。
- **專案**：包含內容的專案。
- **站台**：包含內容的站台。
- **上次成功執行**：工作上次成功執行的日期和時間。
- **下次執行日期和時間**：工作下次按排程執行的日期和時間。
- **平均執行時間**：工作的作業執行花費的平均時間，以工作最近作業的加權平均值計算。
- **平均佇列時間**：工作的作業開始前在佇列中等待的平均時間，計算方式與平均執行時間相同。
- **工作類型**：工作的種類，例如擷取重新整理、訂閱或流程。
- **排程**：工作執行的頻率，包括時間和時區。
- **優先順序**：工作的優先順序。數字越小，優先順序越高。
- **工作建立者**：建立工作的使用者。

**作業執行歷程記錄**區段會列出工作在過去 30 天內產生的每個作業，最近的作業會排在最前面。向下捲動，以載入較舊的作業。對於每個作業，您可以查看：

- **作業 ID**：作業的 ID 編號。可以使用它在管理檢視中尋找作業。
- **作業 LUID**：作業的唯一識別碼。可以使用它在 REST API 中參照作業。
- **狀態**：作業的狀態，例如「已完成」、「失敗」或「已取消」。
- **詳細資料**：有關作業的訊息。例如，訂閱作業會顯示成功傳送的檢視數。其他訊息包括失敗原因、延遲訊息或作業被取消的原因。
- **排程時間**：作業按排程執行的日期和時間。
- **開始時間**：作業開始執行的日期和時間。
- **完成時間**：作業完成的日期和時間。
- **佇列時間**：作業開始前在佇列中等待的時間。
- **執行時間**：作業執行花費的時間。

### 工作類型

有數種類型的工作：

- 擷取：包括擷取建立、累加式擷取重新整理，以及完整擷取重新整理。擷取可以按排程執行，或使用**立即執行**手動執行。有關擷取重新整理的詳細資訊，請參閱[快速開始：按排程重新整理資料擷取](https://help.tableau.com/current/server-linux/zh-tw/qs_refresh_extracts.htm)。
- 訂閱：包括工作簿和檢視的訂閱。訂閱可以按排程執行，或在資料重新整理時執行。有關詳情，請參閱[設定訂閱站點](https://help.tableau.com/current/server-linux/zh-tw/subscribe.htm)。
- 流程：包括已排程的流程與手動流程執行。請參閱[作業執行階段容量](https://help.tableau.com/current/online/zh-tw/to_site_capacity.htm)，以瞭解流程最大執行階段的相關資訊，並參閱[並行作業容量](https://help.tableau.com/current/online/zh-tw/to_site_capacity.htm)，以瞭解執行並行流程作業時的容量限制。排程流程多於您擁有的資源區塊的數量可能會導致錯誤。請參閱知識庫文章 [流程待處理作業](https://kb.tableau.com/articles/Issue/flow-job-pending-with-cannot-run-because-your-site-has-reached-its-concurrency-limit-for-extract-refreshes?lang=zh-tw)深入暸解。
- 加密：包括下列項目：
    
    - 擷取加密與解密
    - 流量加密與解密
    - 重設金鑰擷取和流程
- 系統：包含背景程式為支援 Tableau Server 而在背景中處理的所有系統作業。

### 篩選器

您可以篩選以便只查看特定工作。可用的篩選條件有「作業狀態類型」、「工作類型」和「時間範圍」。對於「時間範圍」篩選條件中，您可以按四小時為增量在過去一到 24 個小時中選擇。如果您是伺服器管理員，那麼「系統作業」中用於篩選的選項可用。

## 取消作業

可取消擷取重新整理、訂閱及流程執行工作。您一次只能取消一項作業，不支援一次選取多個工作來進行取消。

當您取消作業時，電子郵件（其中包含取消作業的時間、受影響的內容，以及取消前的作業執行時間）將傳送到在**「取消作業」**對話方塊中選取的接收者。此外，您可以新增自訂附註，以將其加入電子郵件中。

如果您未選取任何接收者，將會取消作業，但不會傳送任何電子郵件。

若要取消作業，請選取「作業 ID」旁的省略符號，然後使用對話方塊取消作業：

![「取消」按鈕。](/tableau/current/zh-tw/server-linux/zh-tw/Img/backgrounder_job_cancel.png)

![「取消作業」對話方塊，其中突出顯示了用於向站台管理員傳送有關已取消作業電子郵件的核取方塊。](/tableau/current/zh-tw/server-linux/zh-tw/Img/backgrounder_job_cancel_dialog.png)

## 狀態

作業有七種狀態，停留在每個狀態上將會顯示更相關的資訊。

- **「已完成」：**此作業會顯示為**「已成功完成」**，在您停留在狀態上時，您會在所顯示的工具提示中看到完成作業時的時間。
    
    ![「已完成」旁邊會出現一個綠色標記。](/tableau/current/zh-tw/server-linux/zh-tw/Img/backgrounder_job_completed.png)
    
    ![表示作業已於 2019 年 6 月 13 日上午 10:23 成功完成的訊息。](/tableau/current/zh-tw/server-linux/zh-tw/Img/backgrounder_job_completed_tootip.png)
- **「進行中」：**此作業會顯示為**「進行中」**。當您將滑鼠指針暫留在狀態上時，工具提示中顯示作業已執行多長時間。
    
    ![進行中圖示。](/tableau/current/zh-tw/server-linux/zh-tw/Img/backgrounder_job_inprogress.png)
    
    ![顯示進行中作業執行時間的工具提示。](/tableau/current/zh-tw/server-linux/zh-tw/Img/backgrounder_job_inprogress_tooltip.png)
- **「進行中」：**此作業處於**進行中**，但**執行延遲**。Tableau 會追蹤相同作業的平均執行時間，如果目前執行時間超過平均執行時間，則會視為執行延遲。當您將滑鼠指針暫留在狀態上時，所顯示的工具提示中提供作業執行時間超出平均時間的時長以及其平均執行時間。
    
    ![提示作業執行時間比之前的執行時間更長的進行中圖示。](/tableau/current/zh-tw/server-linux/zh-tw/Img/backgrounder_job_late.png)
    
    ![顯示超出先前執行時間的進行中作業執行時間的工具提示。](/tableau/current/zh-tw/server-linux/zh-tw/Img/backgrounder_job_late_tooltip.png)
- **「擱置中」：** 此作業目前處於**擱置中**，等待有背景程式容量可用時執行。當您將滑鼠指針暫留在狀態上時，所顯示的工具提示中提供作業排入佇列中已有多長時間。
    
    ![已佇列作業圖示。](/tableau/current/zh-tw/server-linux/zh-tw/Img/backgrounder_job_queued.png)
    
    ![顯示進行中佇列時間的工具提示。](/tableau/current/zh-tw/server-linux/zh-tw/Img/backgrounder_job_queued_tooltip.png)
- **待處理：**此流程無法執行，因為資源區塊數量小於您安排的流程數量，且站台已達到其併發上限。
    
    ![已佇列作業圖示。](/tableau/current/zh-tw/server-linux/zh-tw/Img/backgrounder_job_queued.png)
    
    ![說明因站台已達到其擷取重新整理並行上限，排入佇列的作業無法執行的通知。](/tableau/current/zh-tw/server-linux/zh-tw/Img/backgrounder_job_pending_flow.png)
- **「擱置中」：**此作業目前處於**擱置中**，但**執行延遲**。Tableau 會追蹤相同作業的平均排入佇列時間，如果目前排入佇列的時間超過平均排入佇列時間，則會視為執行延遲。當您將滑鼠指針暫留在狀態上時，所顯示的工具提示中提供作業超出平均排入佇列時間的時長。
    
    ![提示比之前的之前更長的佇列時間的已佇列作業圖示。](/tableau/current/zh-tw/server-linux/zh-tw/Img/backgrounder_job_queued_late.png)
    
    ![顯示超出先前佇列時間的進行中佇列時間的工具提示。](/tableau/current/zh-tw/server-linux/zh-tw/Img/backgrounder_job_queued_late_toolip.png)
- **\[已取消\]：**伺服器或網站管理員**取消**此作業。當您將滑鼠指針暫留在狀態上時，所顯示的工具提示中提供取消作業的時間以及取消前執行作業的時長。
    
    ![黃色感嘆號和「已取消」字樣。](/tableau/current/zh-tw/server-linux/zh-tw/Img/backgrounder_job_canceled.png)
    
    ![比啊是作業在執行 29.5 分鐘後於 2019 年 6 月 11 日晚上 9:55 被取消的訊息。](/tableau/current/zh-tw/server-linux/zh-tw/Img/backgrounder_job_canceled_tooltip.png)
- **「失敗」：**此作業會顯示為**「失敗」**。當您將滑鼠指針暫留在狀態上時，所顯示的工具提示中提供作業失敗的時間、失敗之前執行作業的時長，以及作業失敗的原因。
    
    ![「失敗」一詞旁邊有一個紅色感嘆號。](/tableau/current/zh-tw/server-linux/zh-tw/Img/backgrounder_job_failed.png)
    
    ![表明由於憑證無效，作業在執行 51.6 分鐘後於 2019 年 6 月 11 日凌晨 4:23 失敗的訊息。](/tableau/current/zh-tw/server-linux/zh-tw/Img/backgrounder_job_failed_tooltip.png)
- **已暫停：**此作業顯示為**失敗**，帶有暫停圖示。如果作業連續失敗 5 次，則會暫停作業。已暫停的工作仍然可用，但是背景程式不會為這些工作建立作業，直到使用者將其恢復為止。
    
    ![已暫停作業圖示。](/tableau/current/zh-tw/server-linux/zh-tw/Img/backgrounder_job_suspended.png)
    
    ![說明作業無法針對擱置任務執行的工具提示。](/tableau/current/zh-tw/server-linux/zh-tw/Img/backgrounder_job_suspended_details.png)