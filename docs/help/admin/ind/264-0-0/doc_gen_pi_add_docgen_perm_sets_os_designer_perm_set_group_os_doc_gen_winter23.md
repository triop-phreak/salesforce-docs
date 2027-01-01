---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89f6341ad4d56372724cac6137f36bed95d9e28bfdce6a798fdd99c493c50667
title: Add DocGen Permission Sets to the Omnistudio Designer Permission Set Group for Omnistudio Document Generation Winter '23
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_pi_add_docgen_perm_sets_os_designer_perm_set_group_os_doc_gen_winter23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_pi_add_docgen_perm_sets_os_designer_perm_set_group_os_doc_gen_winter23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a0f7ecdd634e071c2d2fd07db37ee8afe6c10e6308d6d33784e00811e6cc081f
description: In this procedure you add DocGen Permission Sets to the Permission Set Group for Omnistudio Designer users that you created. DocGen Designer permission set allows you to design document templates and generate documents.
products:
  - Omnistudio Document Generation
release: "264"
---
# Add DocGen Permission Sets to the Omnistudio Designer Permission Set Group for Omnistudio Document Generation Winter '23

In this procedure you add DocGen Permission Sets to the Permission Set Group for Omnistudio Designer users that you created. DocGen Designer permission set allows you to design document templates and generate documents.

This procedure applies if the same users are Omnistudio Designers and DocGen Designers.

For more information see, Omnistudio Post-Installation Tasks for Summer '22.

1. From Setup, enter perm in the Quick Find box, then select **Permission Set Groups**.
2. Click the API Name of the Permission Set Group you created for Omnistudio Designer users.
3. From Permission Sets section, click **Permission Sets in Group**, then click **Add Permission Set**.
4. Select **Omnistudio Admin**, **DocGen Designer** and **Docgen Designer Standard User** options and click **Add**.
5. If a **review the following license assignment** prompt appears, click **Continue**.
6. Click **Done**.