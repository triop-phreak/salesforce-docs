---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5b718afc08371929e0cb8af68b38e80ca174d87f702ee3e57d227b55d1a34125
title: 備份 Tableau Server 的最佳作法電腦
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/upgrade_best_practices_server.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/upgrade_best_practices_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fc009cb2aa42df61044f2c8fec6120b0be3552815e10283d3d69574b72dbc229
description: Best practices for minor version upgrades and patches on Tableau Server.
---
[跳至主要內容](#main-content)

# 備份 Tableau Server 的最佳作法電腦

本主題提供在執行 Tableau Server 的電腦上執行次要版本升級或修補的步驟。

**重要資訊：**任何主要版本的作業系統或Linux系統核心更新升級（例如： RHEL 7.x 至 RHEL 8.x）必須遵循藍/綠指南。**請勿直接在已執行 Tableau Server 的電腦上進行主要版本升級。**即使依照下列步驟操作，Tableau Server 在啟動時也會處於不穩定狀態。  
  
**直接在執行 Tableau Server 的電腦上進行主要作業系統版本升級將導致 Tableau Server 安裝不受支援。**  
  
有關藍/綠方法升級詳情，請參閱[使用藍/綠方法升級 Tableau Server](https://help.tableau.com/current/server-linux/zh-tw/server-upgrade-blue-green.htm)。

對執行 Tableau Server 的電腦的作業系統或 Linux 核心進行次要版本更新或修補：

1. 使用 TSM 停止 Tableau Server：
    
    在命令提示字元後鍵入： `tsm stop` 並等到所有服務完全停止。
2. 執行 `stop-administrative-services` 程式碼停止 TSM 管理服務，預設為：
    
    `/opt/tableau/tableau_server/packages/scripts.<version_code>/stop-administrative-services`
3. 依照 IT 團隊或作業系統供應商的指示為叢集中的所有節點修補作業系統。
4. 如果修補程式需要重新啟動作業系統，請確保 Tableau Server 叢集中的所有主機已完成重新啟動，然後再重新啟動 Tableau Server。
5. 使用 TSM 啟動 Tableau Server：
    
    在命令提示字元後鍵入： `tsm start` 並等到所有服務完全啟動。