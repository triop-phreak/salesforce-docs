---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c49ec3bb5cea76f31be71e09e28331f43af238dbc6147fbb21290d250f9343ec
title: Tableau Desktop 授權到期
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/adminview_desktop_license_expiration.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/adminview_desktop_license_expiration.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6fffd7a46442c1e9a55761fa04e63a9144f98c41f90224d8d2424a806c2dd7e2
description: Monitor Tableau license expiration dates and statuses using this Tableau Server admin view.
---
[跳至主要內容](#main-content)

# Tableau Desktop 授權到期

**附註：**只有伺服器管理員才能使用此檢視。要存取多站台部署上的伺服器檢視，請按一下站台功能表，並選取**管理所有站台**。有關如何巡覽到管理檢視的資訊，請參閱[管理檢視](https://help.tableau.com/current/server-linux/zh-tw/adminview.htm) 。

「Tableau Desktop 授權到期」檢視會為伺服器管理員提供有關組織中哪些 Tableau Desktop 授權已過期或需要維護更新的資訊。這可能會幫助您有效地管理授權。該檢視可以幫助您回答以下問題：

- 哪些定期授權已過期？
- 哪些永久授權已過了維護期？
- 哪些永久授權即將進行維護更新？

若要更新授權或取得其他續訂資訊，[請參閱如何續訂您的 Tableau 授權](https://www.tableau.com/zh-tw/support/renew)。

**附註：**要取得授權資料，需要將每個 Tableau Desktop 副本設定為將資料傳送至 Tableau Server。透過使用指令碼或協力廠商軟體安裝和設定 Tableau，此設定可以在安裝時完成。有關詳情，請參閱[設定 Tableau Desktop 授權報告](https://help.tableau.com/current/desktopdeploy/zh-tw/desktop_deploy_reporting_admin.htm)。  
  
為檢視授權資料，必須在 Tableau Server 上啟用 Tableau Desktop 授權報告。請參閱[啟用和設定 Tableau Desktop 授權報告](https://help.tableau.com/current/desktopdeploy/zh-tw/desktop_deploy_reporting_admin.htm#enable)。

篩選器：

- **產品金鑰** - 鍵入字串來篩選儀表板，以只顯示包括該字串的那些授權。例如，若要僅查看以 TDTD 開頭的授權，請鍵入 TDTD 並按 \[返回\] 以篩選檢視。按一下字串後面 \[x\] 以重設篩選器。
- **部門** - 使用此篩選器控制儀表板顯示的授權所屬的部門。系統根據註冊 Tableau Desktop 副本時所使用的 \[部門\] 值來填充此篩選器。
- **持續時間** - 使用此篩選器控制儀表板顯示資訊的時長。

該檢視包括以下表格，您在檢視頂端設定的篩選器會影響這些表格：

- 哪些金鑰過了維護期 - 該表格用垂直線指明六個月的更新維護視窗的關閉點，以顯示維護已經到期的產品金鑰。如果金鑰維護已過期了六個多月，則需要購買新金鑰以便有資格獲得支援或升級。
- **哪些定期授權已過期**－此處會顯示已過期的定期產品金鑰。
- 金鑰維護排程是什麼 - 此檢視顯示了金鑰及其維護狀態。