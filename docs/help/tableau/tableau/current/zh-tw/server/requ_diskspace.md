---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7f04856e5a1944daac1a87e4f0fe996956959e733dc8ec26a362575d76a3c376
title: 磁碟要求
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/requ_diskspace.md
canonical_url: https://help.tableau.com/current/server/zh-tw/requ_diskspace.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d9184138ac070e787125bef773bc407dbd1c9b2db9a5c239e5582d59be2edc70
description: Understand disk space requirements for Tableau Server.
---
[跳至主要內容](#main-content)

# 磁碟空間要求

通常，在估算指派給 Tableau Server 日常使用的額外磁碟空間量時，您必須考慮擷取是否將發佈到 Tableau Server 的情況，並考慮預期要發佈到 Tableau Server 的工作簿的數量。如果預計要使用擷取，Tableau 建議您至少要有幾百 GB 的磁碟空間。如果預計不會使用擷取，則可能只需要大約 50 GB 便可滿足您的使用需求。若要設定磁碟機空間通知，請參閱[設定伺服器事件通知](https://help.tableau.com/current/server/zh-tw/email.htm#drive-space)。

期望使用 Linux 版 Tableau Server？請參閱[磁碟空間要求](https://help.tableau.com/current/server-linux/zh-tw/requ_diskspace.htm)。

Tableau Server 具有足夠的磁碟空間至關重要。若 Tableau Server 安裝中任何節點上的磁碟空間不足，則效能可能會不穩定，包括無法存取 Tableau Server 或 TSM Web UI。有關疑難排解步驟，請參閱 Tableau 知識庫中的 [Tableau Server 節點上的磁碟空間使用情況疑難排解](https://help.tableau.com/current/server/zh-tw/trouble_disk_space.htm)。

以下因素會影響磁碟空間要求，以及您可以安裝 Tableau Server 的位置：

## 磁碟機大小和磁碟分割類型

Tableau Server 磁碟機上使用的磁碟類型可能會影響 Tableau Server 安裝的可用空間量。

- Master Boot Record (MBR) 磁碟分割支援高達 2 TB （2T） 的磁碟分割和硬碟，可用於啟動磁碟機。
- GUID 分割區資料表 (GPT) 磁碟分割支援高達 18 艾位元組的分割區和硬碟，但無法用於啟動磁碟機。在其他磁碟機上安裝 Tableau Server 時，這是不錯的選擇，因為它們提供了太多的磁碟空間，使企業能夠隨著時間的推移進行延展。

## 將擷取發佈到 Tableau Server

考慮將發佈到 Tableau Server 的擷取的數量，以及每個擷取的大小。透過將若干擷取發佈到 Tableau Server 並隨後檢查使用的磁碟空間來測試您的需求。可以利用這個磁碟空間容量，幫忙計算出隨著時間會有多少擷取被發佈到 Tabeau Server 上，以及每個現有擷取的大小將如何增加。

## 重新整理擷取

考慮擷取重新整理期間臨時目錄所需的空間。在重新整理期間存儲擷取的臨時目錄需要的磁碟空間可能最多要比擷取的最終檔案大小大三倍。

## 建立多個工作簿

如果使用工作簿，請考慮將發佈到 Tableau Server 的工作簿的數量。單個工作簿的磁碟空間量往往很少。但是，如果預計要發佈數千個工作簿，則可能需要指派額外的磁碟空間來容納這些工作簿。

## 記錄

為了說明進行日常管理和故障排查，Tableau Server 會在其正常操作過程中建立記錄檔案。根據設定的記錄層級，記錄可能會對 Tableau Server 電腦上必需的磁碟空間量產生顯著影響。

## 備份和還原程序

建立備份所需的可用磁碟空間因 Tableau Server 存放庫和檔案存放區服務中的資料量及其與 tabadmincontroller 服務的搭配而異。在備份期間，會暫停清除舊擷取的背景工作。這表示在備份期間，擷取重新整理將保留額外檔案，增加了磁碟空間使用量。如果備份需要很長的時間，或組織使用許多定期更新的擷取，則可能會導致大量的暫存磁碟空間使用量。備份完成後，將會移除這些暫存檔案。

根據於節點是否託管存放庫、檔案存放區、控制器或是它們的組合，下表列出了備份的磁碟空間要求。在多節點 Tableau Server 環境中，需要估計每個節點上所需的磁碟空間。

<table style="max-width: 100%;" class="simple-table"><colgroup><col style="width: 110px;"><col style="width: 110px;"><col style="width: 107px;"><col></colgroup><tbody><tr><th>存放庫</th><th>檔案存放區</th><th>控制器</th><th>需要的磁碟空間</th></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td><td>&nbsp;</td><td>&nbsp;</td><td><p>3x 存放庫資料 +250 MB</p><p>若要取得存放庫資料的預估，請檢查 <code>&lt;data directory&gt;/pgsql/data/base</code> 目錄的大小。</p><p>若要取得存放庫資料的實際大小，請開啟備份檔案並使用 workgroup.pg_dump 檔案的大小。</p></td></tr><tr><td>&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td><td>&nbsp;</td><td><p>1.5x 檔案存放區資料</p><p>若要取得檔案存放區資料（擷取、流程等）的預估，請檢查 <code>&lt;data directory&gt;/dataengine</code> 目錄的大小。</p></td></tr><tr><td>&nbsp;</td><td>&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td><td>3x 存放庫資料 + 250 MB + 2.5x 檔案存放區資料</td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td><td>&nbsp;</td><td>3x 存放庫資料 + 250 MB + 1.5x 檔案存放區資料</td></tr><tr><td>&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td><td>3x 存放庫資料 + 250 MB + 1.5x 檔案存放區資料</td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td><td>&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td><td>3x 存放庫資料 + 250 MB + 2.5x 檔案存放區資料</td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td><td>3x 存放庫資料 + 250 MB + 1.5x 檔案存放區資料</td></tr></tbody></table>

#### 還原磁碟空間需求

您必須具有足夠的磁碟空間，才能順利執行資料庫還原程序。

若要還原 Tableau Server：

- 在控制器節點上，您需要的可用空間至少等於備份封存的大小。
- 在存放庫節點上，您需要的可用空間至少等於備份封存中存放庫資料大小的三倍，再加上 250 MB 以及 pgsql 資料目錄的大小。
- 在檔案存放區節點上，您需要的可用空間至少等於備份封存中資料引擎資料夾大小的兩倍。

## 站台匯出與匯入

就像備份與還原過程一樣，站台匯出與匯入需要足夠的磁碟空間。必須至少有足夠的空間來容納匯出的檔案。可以使用備份與還原的要求作為指南考慮站台匯出和匯入時所需磁碟空間。

該匯出檔案會直接在 TSM `basefilepath.site_export.exports` 變數中定義的目錄中產生。有關更多詳細資訊，請參閱 [tsm sites export](https://help.tableau.com/current/server/zh-tw/cli_sites_tsm.htm#TSMExport)。

有關檔案路徑及其修改方式的詳情，請參閱[tsm File Paths](https://help.tableau.com/current/server/zh-tw/cli_default_filepaths_tsm.htm)。