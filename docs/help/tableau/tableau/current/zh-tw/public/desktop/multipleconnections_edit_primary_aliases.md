---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b01e4aba773146a4f2fbed820ff37674f58e62777c40560dcc61a641b66ff516
title: 編輯主別名
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/multipleconnections_edit_primary_aliases.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/multipleconnections_edit_primary_aliases.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 950b1ac83b74aaf65c38b788ba2be661f68dff1e3d497753bcf494fbbe46ac53
description: Alias field values using data blending to rename dimension values.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 使用資料混合為欄位值指定別名

資料混合是一種合併資料的方法。資料混合的工作方式是：使用從屬資料來源中的資料補充主要資料來源中的資料。

別名是可指派給維度欄位中的值的備用名稱。您可以使用別名來重命名維度內的特定值。當您想要在檢視中顯示更相關或更具描述性的維度值（而不僅僅是原始資料提供的值）時，這可能非常有用。

您可以使用資料混合作為一種方法，透過使用另一個資料來源中的欄位值為資料來源中的值重新指定別名。為此，從屬資料來源中必須有一個欄位，包含主要資料來源中欄位的別名。

例如，假設您有一個包含水果相關資訊的主資料來源，其中包括水果名稱以及水果與之關聯的代碼值。從屬資料來源包含的欄位具有更具描述性的代碼值。

<table><colgroup></colgroup><tbody><tr><td><b>主要資料來源</b><table class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Fruit</b></td><td><b>Fruit ID</b></td></tr><tr><td>Apple</td><td>A</td></tr><tr><td>Banana</td><td>B</td></tr></tbody></table></td><td><b>從屬資料來源</b><table class="table--plain"><colgroup><col></colgroup><tbody><tr><td><b>Alternate ID</b></td></tr><tr><td>APP</td></tr><tr><td>BAN</td></tr></tbody></table></td></tr></tbody></table>

在為主要資料來源中的欄位重新指定別名時，您可以建立一個檢視，該檢視將原始代碼值取代為更具描述性的代碼值。

**附註：** 使用從屬資料來源為主要資料來源提供別名之後，您不再需要從屬資料來源，可以將其關閉。

### 為欄位值指定別名

1. 設定主要資料來源和輔助資料來源，並在這些資料來源之間建立關係。有關詳情，請參閱[混合您的資料](https://help.tableau.com/current/public/desktop/zh-tw/multiple_connections.htm#step4relationships)。此範例中使用的資料來源為 Fruit Stand 和 Alternate ID。
    
    ![已選取「水果攤」值的資料窗格。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/blending_editprimaryalias_ex_main.png)
2. 在 \[資料\] 窗格中選取主要資料來源，然後將要指定別名的欄位拖到檢視中。
    
    對於此範例，主要資料來源是 Fruit Stand。
3. 在 \[資料\] 窗格中選取從屬資料來源，並將包含別名資訊的欄位拖到檢視中。
    
    對於此範例，從屬資料來源是 Alternate ID。**附註：** 您用於為主要資料來源中的欄位值指定別名的欄位不能是用於連結主要資料來源和從屬資料來源的連結欄位。
    
    在此範例中，從屬資料來源中的 \[Alternate ID\] （備用 ID）欄位包含主要資料來源中的 \[Fruit Stand\] （水果店）欄位所需的別名資訊。
    
    ![顯示水果 ID 及其替代 ID 的資料表。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/blending_editprimaryalias_ex_primarysecondary.png)
4. 以右鍵按一下（在 Mac 上，Control + 按一下）從屬資料來源中的欄位，並選取 \[編輯主要別名\] 。
    
    主要資料來源中的值在從屬資料來源中必須有對應的別名值。 \[有別名\] 下方的星號確認資料來源具有對應的別名值。
    
    ![編輯水果 ID 別名的對話方塊。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/blending_editprimaryalias_ex_dialog.png)

**附註：** 如果 \[有別名\] 下未顯示星號，則要麼是輔助資料來源沒有對應的別名來相符主要資料來源中的欄位值，要麼是主要資料來源中的多個欄位值在從屬資料來源中具有相同別名。在這種情況下，無法使用從屬資料來源中的資料為主要資料來源中的欄位值指定別名。

6. 按一下 \[OK\] （確定）。從屬資料來源中的別名值將取代主要資料來源中的欄位值。在此範例中， \[Alternate ID\] （備用 ID）欄位中更具描述性的代碼值將取代 \[Fruit ID\] （水果 ID）欄位中的值。
    
    ![包含水果 ID 和替代 ID 列的儀表板。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/blending_editprimaryalias_ex_aliased.png)
7. （可選）從 \[資料\] 功能表中選取從屬資料來源，並選取 \[關閉\] 。