---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5b3ae912586455b369693bf8b691c57cbc9546886fb643f74b012f11efd0c6b
title: Work with Formulas in Edit Block
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_work_with_formulas_in_edit_block_14867.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_work_with_formulas_in_edit_block_14867.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 73dd50aa26a79ed0a4ba6e74e8fdd21d8cfcc6beb537312399109890a19646f6
description: Perform equations and combine strings by using Formula Elements. Place formulas within an Edit Block to access element values within a specific Edit Block entry. Place Formula outside of the Edit Block in the same Step to access an element value for all of the Edit Block entries.
products:
  - Omnistudio
release: "264"
---
# Work with Formulas in Edit Block

Perform equations and combine strings by using Formula Elements. Place formulas within an Edit Block to access element values within a specific Edit Block entry. Place Formula outside of the Edit Block in the same Step to access an element value for all of the Edit Block entries.

1. Add a Formula element to the Edit Block.
2. Using the merge field syntax, add the Edit Block's Element Name and the Element Name for the element you want to access in the Formula. For example, %EditBlock:FirstName%. For more information on merge fields, see [Access Omniscript Data JSON with Merge Fields](https://help.salesforce.com/s/articleView?id=xcloud.os_access_omniscript_data_json_with_merge_fields_22053.htm&release=264.0.0&type=5 "Enable Omniscript elements and element properties to access data JSON using merge fields. A merge field is a variable that references the value of a JSON node. For example, if a JSON node is \"FirstName\": \"John\", then the merge field %FirstName% returns John.").
3. Add a |n after the Edit Block element name to set the formula to only access the merge field's value for its instance. Using the |n syntax is necessary because the Edit Block stores entry values in an array format. The resulting syntax is %EditBlock|n:FirstName%.
4. Concatenate values by combining them using the |n syntax. For example, %EditBlock|n:FirstName% + " " + %EditBlock|n:LastName%.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/oseditblockexample.gif)

You can easily validate the Edit Blocks by using formulas. For example, EditBlock1 has fields Name, Xfield, Yfield, and sizefield.

To validate EditBlock1, use these formulas:

- Number of rows in EditBlock1: `COUNT(%EditBlock1%)`
- Verify if there's a row with value `X = Test`: `IF(CONTAINS(%EditBlock1:Xfield%, "Test"),true,false)`
- Verify if all `Y` columns are null: `IF(%EditBlock1:Yfield%==NULL,true,false)`
- Total sum of sizefield: `SUM(%EditBlock1:sizefield%)`

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note

When working with validations, formulas, or messaging elements in Omniscripts, always use the `|n` notation to reference fields in Edit and Repeat blocks. Without it, only the first row is evaluated.

For example, instead of:

`%ChildList:RadioChildCitzPick% ==         %ChildList:RadioChildRelParPick%`

use:

`%ChildList|n:RadioChildCitzPick% ==         %ChildList|n:RadioChildRelParPick%`

This ensures the validation checks the current row, not just the first one, preventing incorrect results.

## Access Index of an Edit Block Array in a Formula

Access each index of an Edit Block array in a formula.

1. Place a Formula outside of the Edit Block.
2. In the Formula editor, add the Element Name using the merge field syntax. For example, to return the sum of all the entries for a Number element in an Edit Block, you would use the following syntax in the formula editor: SUM(%EditBlock1:NetIncome%), where NetIncome is the name of a Number element.
3. (Optional) When using the vlcEditBlockFS.html template, display the formula at the top of the Edit Block by adding the Formula element's name to the Edit Block's **Sum Element** property.