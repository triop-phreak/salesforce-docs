---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 42ea0e84222dfe1b9124a2d05ac288e9fa45b453fb54dc74dfc9f115ef74351b
title: Tableau Server 升級的運作方式
collection: tableau
version: next
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/next/zh-tw/server-linux/server-upgrade-how-upgrade-works.md
canonical_url: https://help.tableau.com/v0.0/server-linux/zh-tw/server-upgrade-how-upgrade-works.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1f5e146b146960cc7acb00a64ccae7f3c74657946c99689048646231b12726fa
description: Understand how the side-by-side Tableau Server upgrade process works.
---
[跳至主要內容](#main-content)

# Tableau Server 升級的運作方式

從 Tableau Server 2018.2 或更高版本升級時，您無需卸載以前的版本。升級過程設計為將新版本與現有版本並排安裝，然後從更低版本切換到更高版本。

執行 TSM 至 TSM 升級（2018.2.x 版至更高版本）時，直到您使用升級指令碼進行升級之前，您必須保留並執行現有版本。如果在升級之前卸載現有版本，您將無法升級。對於您的最終使用者，這樣可以減少停機，因為您在現有版本正在執行的同時安裝新版本。只有在升級指令碼實際升級到新版本期間，伺服器才不會執行。

安裝新版本並升級之後，您可以卸載以前的版本（如果選取這樣做）。您可以無限期保留已安裝的舊版本，但您可能選取將其卸載的一個原因是為了釋放特定於舊版本的檔案所使用的磁碟空間。若要瞭解卸載 Tableau Server 與完全移除 Tableau Server 的各個方面的不同之處，請參閱[卸載 Tableau Server](https://help.tableau.com/v0.0/server-linux/zh-tw/uninstall_server.htm)。

升級 Tableau Server 時，需要在升級過程中停止並啟動伺服器。在此停止/重新啟動的過程中，Tableau Server 將無法使用。