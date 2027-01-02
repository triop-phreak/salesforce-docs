---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b663b5ad5265a5f81b420a349b8963b5eb68c1a4ec1ee50d11e75edc92fb757f
title: Tableau Desktop 授權使用情況
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/adminview_desktop_license_usage.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/adminview_desktop_license_usage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 49305976c63dcafa26a2ca930d86c52c3c7ff94c269f69154d1f1d9e9aff4e9f
description: Use the Desktop License Usage view to see who used Tableau Desktop licenses and which are idle.
---
[跳至主要內容](#main-content)

# Tableau Desktop 授權使用情況

**附註：**只有伺服器管理員才能使用此檢視。要存取多站台部署上的伺服器檢視，請按一下站台功能表，並選取**管理所有站台**。有關如何巡覽到管理檢視的資訊，請參閱[管理檢視](https://help.tableau.com/current/server-linux/zh-tw/adminview.htm) 。

Tableau Desktop 授權使用情況檢視可讓伺服器管理員查看組織中 Tableau Desktop 授權的使用情況資料。這可能會幫助您有效地管理授權，並確定是需要更多還是更少的授權。該檢視可以幫助您回答以下問題：

- 誰正在我的企業中使用 Tableau Desktop 授權？
- 是否共用或轉讓了任何授權？
- 是否正在本不需要授權的電腦上使用任何授權？
- 特定使用者是否在使用其授權？
- 正在我的企業中使用哪些類型的授權？

**附註：**要取得授權資料，需要將每個 Tableau Desktop 副本設定為將資料傳送至 Tableau Server。透過使用指令碼或協力廠商軟體安裝和設定 Tableau，此設定可以在安裝時完成；或者透過修改註冊表或屬性清單檔案，此設定可以在安裝後完成。有關詳情，請參閱[設定 Tableau Desktop 授權報告](https://help.tableau.com/current/desktopdeploy/zh-tw/desktop_deploy_reporting_admin.htm)。  
  
為檢視授權資料，必須在 Tableau Server 上啟用 Tableau Desktop 授權報告。請參閱[啟用和設定 Tableau Desktop 授權報告](https://help.tableau.com/current/desktopdeploy/zh-tw/desktop_deploy_reporting_admin.htm#enable)。

篩選器

- **產品金鑰**。鍵入字串來篩選儀表板，以只顯示產品金鑰中的任何地方包括該字串的那些授權。例如，若要僅檢視以 TDTD 開頭的授權，請鍵入 TDTD 並按 \[返回\] 以篩選檢視。按一下字串後面的 X 以重設篩選器。
- **動作**。使用此篩選器根據執行的動作來控制儀表板顯示的內容。動作為 **\[啟用\]** 、 \[使用\] 和 \[返回\] （停用）。如果未選取 \[使用\] 動作，則頂端橫條圖中不顯示任何內容。
- **部門**。使用此篩選器控制儀表板顯示的授權所屬的部門。系統會根據註冊 Tableau Desktop 時指定的部門值來填入篩選器。
- **選取持續時間天數**。使用此滑塊指定儀表板顯示資訊的持續時長天數。預設值為 183 天。

將游標懸停在前三個篩選器中的篩選器卡上時，將會顯示一個下拉圖示。按一下此圖示以指定檢視是應該包括與篩選器匹配的資料（預設），還是排除與篩選器匹配的資料：

![包含兩個選項的下拉式功能表：包括值和排除值。](/tableau/current/zh-tw/server-linux/zh-tw/Img/filter_include_exclude.png)

## **誰在最近 <nn> 天使用過 Tableau？**

儀表板的此區域顯示了 Tableau Desktop 授權類型（永久授權和定期授權）以及在指定時間內使用每種授權類型的使用者數量的橫條圖。將游標懸停在授權類型段上以檢視授權類型的說明。按一下段來篩選儀表板的其餘部分，以只顯示該授權類型。此動作既篩選顯示已使用授權的表，又篩選顯示未使用授權的表。例如，若要檢視該時間期內使用的短期授權的列表，請按一下 \[短期\] 條。\[已用過\] 和 \[未用過\] 列表會進行篩選，以僅顯示短期授權。

詳細資料表顯示在橫條圖下面。對於表中的每個列，動作圖示顯示在向您顯示動作上次發生時間的時間線的右上方。

若要以某種格式檢視基本資料清單，以便能夠選取和複製像電子郵件或產品金鑰之類的值，請按一下授權列表中的列，並按一下 \[檢視資料\] 圖示：

![「檢視資料」圖示。](/tableau/current/zh-tw/server-linux/zh-tw/Img/view_data.png)

資料以摘要形式顯示。按一下 \[完整資料\] 以檢視所有資料。從此檢視中，您可以選取和複製單個值，或者將資料下載為文字檔案。

## **最近 <nn> 天中未使用哪些授權**

此儀表板區域顯示了在指定時間期內沒有使用的授權的列表。時間線顯示了上次使用日期。如果將游標懸停在上次使用標記上，則會向您提供資訊，其中包括 Tableau 副本的註冊使用者。