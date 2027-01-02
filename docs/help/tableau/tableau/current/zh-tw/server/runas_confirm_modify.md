---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 46da93a0ea824190057741c3b2e50c8251fc1bb69a550a476a247679fb905c2c
title: 驗證登入權限
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/runas_confirm_modify.md
canonical_url: https://help.tableau.com/current/server/zh-tw/runas_confirm_modify.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 234b8c4a5d3fd7b35caf889ab2b35654a714bc1ac950abdaaac46fe761ecc914
description: Verify and set registry permissions for the Run As service account.
---
[跳至主要內容](#main-content)

# 驗證登入權限

用於執行 Tableau Server 服務的帳戶需要在本機電腦上修改註冊表的使用權限。

在多節點叢集中，只會在叢集中的 tsm 節點上授予登錄權限。

更新執行身分服務帳戶時，TSM 會為您指定的帳戶設定對 Tableau 電腦的登錄權限。您不太可能需要手動應用這些使用權限。

請確認是否已為執行身分服務帳戶授予對 `HKEY_LOCAL_MACHINE\Software\Tableau` 註冊表分支的使用權限。如果已指定為執行身分服務帳戶的帳戶是本機管理組的成員或者是域管理員安全性群組的成員，則此帳戶將不會顯示在 \[使用權限\] 頁面上。

## 權限

TSM 會授予對這些分支的讀取權限和以下特殊權限：

- 查詢值
- 設定值
- 建立子項
- 枚舉子項
- 通知
- 寫入 DAC
- 寫入所有者
- 讀取控制

查看或編輯對註冊表目錄的使用權限：

1. 透過在 Windows 的 \[執行\] 中輸入 `regedit`，然後按一下 **\[確定\]**，以開啟登入編輯程式。
2. 在登入編輯程式中，巡覽到想要在其中查看或編輯使用權限的目錄。以右鍵按一下此目錄，然後按一下 **\[使用權限...\]** 。
3. 在 \[使用權限\] 中的 \[安全性\] 索引標籤上，選取執行身分服務帳戶，然後按一下 **\[進階\]** 。  
    如果您要新增執行身分服務帳戶，則按一下 **\[新增\]** ，並執行用於將使用者帳戶新增到 \[安全\] 索引標籤的 Windows 過程。新增該帳戶後，則選取執行身分服務帳戶，然後按一下 **\[進階\]**
4. 在 \[進階安全設定\] 中的 \[使用權限\] 索引標籤上，選取執行身分服務帳戶，然後按一下 **\[編輯\]** 。
5. 在 \[使用權限項\] 上的 \[基本使用權限\] 下面，驗證是否選取了 **\[讀取\]** 和 **\[特殊使用權限\]** 。驗證是否未選取 **\[只將這些權限應用於此容器內的物件和/或容器\]**。
6. 若要查看或編輯特殊使用權限，請按一下 **\[顯示進階使用權限\]** 。
7. 在 \[進階使用權限\] 下面，驗證本主題開頭所列舉的使用權限是否已選中。驗證是否未選取 **\[只將這些權限應用於此容器內的物件和/或容器\]**。
8. 如果您已設定新的使用權限，則按一下多個視窗中的 **\[確定\]** 以完成操作。如果您已查看使用權限並且未編輯任何內容，則按一下 **\[取消\]** 以關閉所有視窗。