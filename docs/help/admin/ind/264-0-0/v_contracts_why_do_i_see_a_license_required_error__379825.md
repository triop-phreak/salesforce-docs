---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f5fc06abc3cdef47a2030e958e9348cbae56de46e6ea1ce338b4d97c09ed057e
title: Why Do I See a License Required Error?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_why_do_i_see_a_license_required_error__379825.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_why_do_i_see_a_license_required_error__379825.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed44857212398560bb0a4239508904d9b8bb6523015bbe08a33beffbbdf94016
description: If you see a license required error message when you try to perform an action in the org that is part of a managed package, such as generate documents, run Omniscripts, create Omnistudio Data Mappers and so forth, check if the managed package license is assigned to you.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Why Do I See a License Required Error?

If you see a license required error message when you try to perform an action in the org that is part of a managed package, such as generate documents, run Omniscripts, create Omnistudio Data Mappers and so forth, check if the managed package license is assigned to you.

Perform the steps to check or assign the managed package license to the user:

1. From Setup, in the **Quick Find** box, enter Users.
2. Click on the user.
3. Scroll down to Managed Packages. Check if the user is assigned the license.
4. To assign the managed package license, click **Assign Licenses**.
5. Select the Package License checkbox.
    
    - CME: Vlocity CMT
    - INS: Vlocity INS
    - Government: Vlocity Public Sector
6. Click **Add**.
    
    Refresh the page to confirm that the managed package license has been added to the user.