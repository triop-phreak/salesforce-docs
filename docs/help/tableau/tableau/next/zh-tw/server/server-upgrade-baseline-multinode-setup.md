---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8534000e354855eebb72e12cfdfda867b4825cbbb4556cbe613aebdb1a794ffe
title: 多節點升級 ─ 執行設定
collection: tableau
version: next
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/next/zh-tw/server/server-upgrade-baseline-multinode-setup.md
canonical_url: https://help.tableau.com/v0.0/server/zh-tw/server-upgrade-baseline-multinode-setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a9ebd9036a970eef5aa7801f5cfc808737e2b40a779fb0fca535470fb312ff5c
description: Run Setup on the initial node during a multi-node Tableau Server upgrade.
---
[跳至主要內容](#main-content)

# 多節點升級 ─ 執行設定

## 執行安裝程式

1. 以屬於本機管理員群組成員的帳戶登入初始節點。
    
    **附註：**若 Tableau Server 採用 Active Directory / LDAP 進行身分驗證，登入時必須使用網域帳號。執行升級指令碼時，使用本機管理員帳戶將導致錯誤。
2. 巡覽到您在其中複製了 Tableau Server 安裝程式的資料夾，並執行安裝程式。此操作會將新版本的 Tableau Server 與現有的正在執行版本並排安裝。
3. 安裝程式會檢查系統資源，以確認電腦符合最低需求和建議。
4. 安裝程式會顯示現有版本的安裝位置，並會將新版本並存安裝到相同位置。您不能變更安裝位置。
5. 在初始節點上完成安裝時，安裝程式的最後一頁會告知您尚未完成升級。您需要執行升級指令碼來完成升級。將「安裝」視窗在初始節點上保持開啟，然後繼續在叢集中的所有其他節點上執行安裝。
    
    **重要資訊：** 您_必須_先在每個節點上安裝新版本，才可執行升級指令碼。在您在叢集的所有節點上安裝新版本之前，_請勿執行升級指令碼_。

繼續閱讀[多節點升級 ─ 在每個節點上執行設定](https://help.tableau.com/v0.0/server/zh-tw/server-upgrade-baseline-multinode-setup-add-nodes.htm)。