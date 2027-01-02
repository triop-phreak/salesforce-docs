---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2bd989bfe9e7237e6ccadde4a0dafd1f9def1b803fafb21f3d838c77ec89fb93
title: 解除安裝 Tableau Server 獨立閘道
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/server_tsig_uninstall.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/server_tsig_uninstall.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 48b7f5592d3e62610d09d279e6ce3ae87ee80b9af850cbfe1598d9fb37332183
description: Uninstall Tableau Server Independent Gateway.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# 解除安裝 Tableau Server 獨立閘道

本主題將引導您完成解除安裝 Tableau Server 獨立閘道的流程。

## 解除安裝獨立閘道

解除安裝獨立閘道流程包含兩個步驟：

1. 使用 TSM 在 Tableau Server 中停用獨立閘道執行個體。
    
    要在 Tableau Server 中停用獨立閘道，請在初始 Tableau Server 節點的命令提示字元中執行此命令：
    
    tsm topology external-services gateway disable
2. 從執行獨立閘道執行個體的電腦上解除安裝獨立閘道執行個體。
    
    要從 Linux 電腦中解除安裝獨立閘道，請在 `/opt/tableau/tableau_tsig/packaged/scripts.<version_code>` 目錄中執行 `tableau-tsig-obliterate` 指令碼。這將從電腦中完全移除獨立閘道。
    
    sudo /opt/tableau/tableau\_tsig/packages/scripts.<version\_code>/tableau-tsig-obliterate -y -y -y

要解除安裝獨立閘道的執行個體，請使用 TSM 從伺服器叢集中移除，然後在 Tableau Server 完全重新設定後，從安裝它的電腦上解除安裝獨立閘道。使用 TSM 從 Tableau Server 中移除執行個體時，TSM 不會再向獨立閘道執行個體傳送任何通訊，因此獨立閘道不會察覺到任何設定變更。但獨立閘道會繼續根據上次已知的設定做出回應，並且 Tableau Server 會繼續接受這些回應。還需要從執行它的電腦中移除獨立閘道執行個體。