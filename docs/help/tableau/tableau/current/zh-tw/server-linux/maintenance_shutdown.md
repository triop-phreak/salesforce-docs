---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 34f79f6dee15381570e1111e1913ddbb4009ced238c135b32c34e2b13e406e0e
title: 停止或重新啟動 Tableau Server 電腦
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/maintenance_shutdown.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/maintenance_shutdown.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bf1de019185bd73eb5ab4767b1d67942b7d337b6ccbf917f51ec71eb78feb026
description: Stop or restart the computer running Tableau Server safely.
---
[跳至主要內容](#main-content)

# 停止或重新啟動 Tableau Server 電腦

最佳做法是_一律_先停止 Tableau Server，接著停止或重新啟動在其中執行的電腦。無論您是在虛擬機器 (VM) 或專用硬體上執行 Tableau，都應遵循上述做法。未先停止 Tableau Server 之前，請勿關閉電腦。在 Tableau 執行時將電腦關機，除了可能導致無法順利重新啟動 Tableau Server，還可能會產生意外結果。

為安全起見，無論您是執行指令碼程序關閉系統，或手動關閉電腦，都請依照下列步驟執行：

1. 停止 Tableau Server。
    
    您可透過命令列、使用 `[tsm stop](https://help.tableau.com/current/server-linux/zh-tw/cli_stop_tsm.htm)` 命令或從 TSM Web UI 完成此工作；方法是，請按一下 \[Tableau Server 執行中\]，然後選取 \[停止 Tableau Server\]。
    
    **附註：**即使您已停止 Tableau Server，部分 TSM 程序仍會繼續執行。此為正常情況，您可放心進行後續操作並停止電腦。這些執行中的服務將在電腦停止後自行關閉。
2. 一旦 Tableau 已停止，您即可停止電腦。
3. 準備就緒後，請重新啟動電腦。重新啟動的時機可在您已完成計劃性維護工作，或是電腦有一段長時間停機之後。
4. 啟動 Tableau Server。
    
    您可透過命令列、使用 `[tsm start](https://help.tableau.com/current/server-linux/zh-tw/cli_start_tsm.htm)` 命令或從 TSM Web UI 完成此工作。若要採取上述方式，請按一下 \[Tableau Server 已停止\]，然後選取 \[啟動 Tableau Server\]。
    
    TSM 會在電腦啟動時自動啟動，因此即使 Tableau Server 已停止，您還是可執行 tsm 命令。