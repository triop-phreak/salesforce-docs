---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: acb3c9bdd46d6fa15d50341da2cbbd3d9bd8f33180d107947372a7840228b955
title: What Happens When I Delete an Account?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_what_happens_when_i_delete_an_account.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_what_happens_when_i_delete_an_account.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e96b418e42429a34ef59affd55350c80594ba95334bdf90ed349a9caf06006a4
description: When you delete an Account, NPSP deletes associated Recurring Donations, Allocations, and Relationships in addition to standard Salesforce detail records.
products:
  - Nonprofit
release: "264"
---
# What Happens When I Delete an Account?

When you delete an Account, NPSP deletes associated Recurring Donations, Allocations, and Relationships in addition to standard Salesforce detail records.

If there are associated Closed/Won Opportunities or Cases (with any status), you won't be able to delete the Account. You must first delete these records manually before you can delete the Account.