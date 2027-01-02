---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7f8f468db31e6fbcd7ecaf508afecfc5bb71b8bf1ab7e3d16361299d78e9f94c
title: Channel Order App Permission Sets
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/coa-permission-sets.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/coa-permission-sets.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7e21fedb58642392169120ebed8520f80537823aab768719deb321ab3cb8dc31
products:
  - AppExchange
---

# Channel Order App Permission Sets

You control access to the Channel Order App (COA) with the COA User and COA Admin user permission sets. The permission sets determine how users can interact with objects and features in the COA. Learn how to assign the correct permission set based on a user’s role on your team.

<sfdocstbl><table><col /><col /><col /><thead><tr><th>Permission Set</th><th>Users Can</th><th>Assign To</th></tr></thead><tbody><tr><td>COA User</td><td><p>Create and manage customers.</p> <p>Submit, edit, recall, and clone orders, and delete order drafts.</p> <p>View COA custom objects.</p></td><td>Team members who submit and manage customer orders.</td></tr><tr><td>COA Admin User</td><td><p>Create and manage customers.</p> <p>Submit, edit, recall, and clone orders, and delete order drafts.</p> <p>Configure whether orders are sent to Salesforce or a test environment.</p> <p>Modify COA custom objects.</p></td><td>Team members who administer the COA and whose role includes these tasks:<ul><li><p>Setting up the COA</p></li><li><p>Assigning access to the COA</p></li><li><p>Building custom integrations using COA objects</p></li><li><p>Serving as the context user for the COA email service</p></li></ul></td></tr></tbody></table></sfdocstbl>
