---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9256c020a89b64a603726eba563ea416e57d92587a8f22cf2d2d45ad814b4687
title: Consider Updating Sharing Settings for Contractor Portal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_set_organization_wide_sharing_defaults_cp.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_set_organization_wide_sharing_defaults_cp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5cb57e883c21993e86161803d8c420e607aeee4a7db2c2b730d245277b1d1701
description: Consider updating your sharing settings to grant access to the objects used by Contractor Portal.
products:
  - Energy and Utilities
release: "264"
---
# Consider Updating Sharing Settings for Contractor Portal

Consider updating your sharing settings to grant access to the objects used by Contractor Portal.

Some organizations choose to control object access globally using org-wide default settings. Refer to this table for suggested access settings for Contractor Portal objects.

These are suggestions only—your organization may have different security model requirements. Check with your system administrator or implementation partner for help and advice about sharing settings.

1. Go to Setup.
2. In the Quick Find box, search for Sharing Settings.
3. Set these organization-wide defaults (OWD).
    
      
    | Object | Default Internal Access | Default External Access |
    | --- | --- | --- |
    | Program | Public Read Only | Public Read Only |
    | Product | Public Read Only | Public Read Only |
    | Program Product | Public Read Only | Public Read Only |
    | Application Form Template | Public Read Only | Public Read Only |
    | Account | Public Read Only | Public Read Only |
    | Contact | Public Read / Write | Public Read / Write |
    | Business License | Public Read Only | Public Read Only |
4. Save your changes.