---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 50f376496bc6a0645b9e84a703b7961c02d28404b535b43ec461d9ebe9ca6a30
title: Modifying Partner Settings
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/partner-manager/latest/modify-partner-settings.md
canonical_url: https://docs.mulesoft.com/partner-manager/latest/modify-partner-settings
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7677750cdd61abd0948a9f3f1ca7e19d39e3b3145d28ae322be06643d7ed79a2
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
---
product: Partner Manager
version: 2.x
is-latest-version: true
---

# Modifying Partner Settings

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

You can modify a partner’s settings including contact details, identifiers, digital certificates,
acknowledgments, control numbers, and more.

To modify a partner’s settings:

1.  In Partner Manager, select **Partners** in the sidebar.

2.  Click the partner.

3.  Change any of the following settings:

    <table><colgroup><col> <col> <col></colgroup><thead><tr><th>Settings</th><th>Actions</th><th>Additional Information</th></tr></thead><tbody><tr><td><p>Partner information, including a partner’s address, website, and contact details</p></td><td><div><div><ul><li><p>Modify partner information</p><div><p>Click <strong>Edit</strong> in the <strong>About</strong> section, click the contact type, and make the desired modifications.</p></div></li><li><p>Delete a contact</p><div><p>Click <strong>Edit</strong> in the <strong>About</strong> section, click the contact type, and click the <strong>Delete contact</strong> link.</p></div></li></ul></div></div></td><td></td></tr><tr><td><p>Identifiers</p></td><td><div><div><ul><li><p>Add a new identifier</p><div><p>Click <strong>New</strong> in the <strong>Identifiers</strong> section and enter the required fields.</p></div></li><li><p>Delete an identifier</p><div><p>Select the identifier and click <strong>Delete</strong>.</p></div><div><p>Because a partner must have at least one identifier, you can’t delete the last one.</p></div></li></ul></div></div></td><td><p><a href="https://docs.mulesoft.com/partner-manager/latest/partner-manager-identifiers">Sender and Receiver Identifiers</a></p></td></tr><tr><td><p>The partner’s digital certificates, such as X.509 certificates</p></td><td><p>Click <strong>New</strong> in the <strong>Certificates</strong> section.</p></td><td><p><a href="https://docs.mulesoft.com/partner-manager/latest/manage-partner-certificates">Managing Partner and Third-Party Connection Certificates</a></p></td></tr><tr><td><p>Endpoints</p></td><td><div><div><ul><li><p>Create a new endpoint</p><div><p>Click <strong>New</strong> in the <strong>Endpoints</strong> section and enter the required fields.</p></div></li><li><p>Delete an endpoint</p><div><p>Click the endpoint’s link and click <strong>Delete</strong>.</p></div></li></ul></div></div></td><td><p><a href="https://docs.mulesoft.com/partner-manager/latest/create-endpoint">Creating Endpoints</a></p></td></tr><tr><td><p>Acknowledgements, validations, control numbers, character sets (X12 only), and separators (X12 send format only).</p></td><td><div><div><ul><li><p>Modify</p><div><p>Click the appropriate link in the <strong>Validation and acknowledgement settings</strong> section, and make the desired modifications.</p></div></li></ul></div></div></td><td><div><div><ul><li><p><a href="https://docs.mulesoft.com/partner-manager/latest/edifact-receive-read-settings">EDIFACT Receive Settings</a></p></li><li><p><a href="https://docs.mulesoft.com/partner-manager/latest/edifact-send-settings">EDIFACT Send Settings</a></p></li><li><p><a href="https://docs.mulesoft.com/partner-manager/latest/x12-receive-read-settings">X12 Receive Settings</a></p></li><li><p><a href="https://docs.mulesoft.com/partner-manager/latest/x12-send-settings">X12 Send Settings</a></p></li></ul></div></div></td></tr><tr><td><p>Character encoding override option for received AS2 messages.</p></td><td><div><div><ul><li><p>Modify</p><div><p>Click <strong>AS2</strong> in <strong>Global endpoint settings</strong>.</p></div></li></ul></div></div></td><td><p><a href="https://docs.mulesoft.com/partner-manager/latest/as2-encoding">AS2 Receive Character Encoding Override Settings</a></p></td></tr></tbody></table>

## See Also

- [Configuring and Managing Partners](https://docs.mulesoft.com/partner-manager/latest/configure-partner)

- [Creating Partners](https://docs.mulesoft.com/partner-manager/latest/create-partner)

- [Deleting Partners](https://docs.mulesoft.com/partner-manager/latest/partner-manager-delete-partner)
