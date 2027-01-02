---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb9b7b986618b0966c4cc2de82021815d03164038641595ebba86cdc6d9a4fb7
title: Change or Open Your Default Org
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/codebuilder/guides/files/get-started/navigate-ui/codebuilder-default-org.md
canonical_url: https://developer.salesforce.com/docs/platform/code-builder/guide/codebuilder-default-org.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8945672a7aa476c219c570380211dba8fbe7ed1e7c422142611667f34a47057e
products:
  - Agentforce
---
# Change or Open Your Default Org

Agentforce Vibes IDE runs commands against the org that you're logged into. This org is set as your default org for development. If you use a Dev Hub, your default org is typically a scratch org. In the org development model, it’s usually a sandbox, a Developer Edition (DE) org, or a Trailhead Playground.

To connect to an org:

1. Open the Command Palette and run **SFDX: Authorize an Org** or **SFDX: Create a Default Scratch Org**.
2. Select an org type and enter an alias name.
3. Copy or note the verification code that is shown.
   ![Verification code shows in the Agentforce IDE](https://developer.salesforce.com/media/codebuilder/Oauth_code.png '{"class": "image-lg image-framed"}')
4. Login to your org from the login page that opens.
5. To authorize the connection, enter the verification code and click **Allow**. If the code matches, the authentication succeeds.
   ![Enter the verification code in the org](https://developer.salesforce.com/media/codebuilder/Endter_Oauth_code.png '{"class": "image-lg image-framed"}')

The verification status is shown in your Agentforce Vibes IDE, and the name of the connected org is shown on the taskbar.

To set or change the org that you’re developing against, in the Agentforce Vibes IDE status bar, click the org’s name or the plug icon ![default org icon](https://developer.salesforce.com/media/codebuilder/icon_default_org1.png). Then, select a different org, or select **SFDX: Set a Default Org** to authorize a new org.

To open your default org so that you can test your changes or use declarative tools, click the open org icon ![open org icon](https://developer.salesforce.com/media/codebuilder/icon_open_org1.png) in the status bar. Or, open the Command Palette and run **SFDX: Open Default Org**.

To log out of the default org run **SDFX: Log Out from Default Org**.

## See Also

- [Salesforce Development Models](https://developer.salesforce.com/docs/platform/development-models/codebuilder-dev-models.md)
