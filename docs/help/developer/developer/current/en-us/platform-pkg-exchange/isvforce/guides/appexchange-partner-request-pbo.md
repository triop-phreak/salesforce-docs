---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c3ab448ef726fa7a0f308c76a3153ade923521cbff200c4138fa567a4b74c291
title: Request a Salesforce Partner Business Org
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/appexchange-partner-request-pbo.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/appexchange-partner-request-pbo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ad97cf479f7f6dd88013842ca16647f24b770d2b82575c290f0e4136adce123
products:
  - AppExchange
---

# Request a Salesforce Partner Business Org

If you didn’t receive a Partner Business Org (PBO) when you joined the Salesforce Partner Community, log a case to request one. If you created a separate username when you joined the Partner Community, skip this step. Your PBO was automatically provisioned for you when you joined.

1.  Log in to [Salesforce Help](https://help.salesforce.com/) with the username that you used to register for the Salesforce Partner Community, and go to **My Cases**.

2.  Make sure that the partner org associated with your Partner Community login is selected. If it isn’t, click **Select an Org**, and then select **Manage All Orgs**. Find the partner org, and then select **Get Support** or **Log In**.

3.  Click **Create a Case**.

4.  Fill in the required fields.

    1.  For Subject, enter `Requesting Partner Business Org (PBO)`.

    2.  For Description, state that you’re a Salesforce partner and that you’re requesting a PBO.

    3.  When prompted to select a product, click **Pick a different product / topic**.

    4.  For Product, select **Partner Programs & Benefits**.

    5.  For Topic, select **Demo & Partner Business Orgs**.

    6.  Select an instance type and a severity level.

5.  Click **Create Case**.


## Enable Dev Hub in Your Partner Business Org

After Salesforce provisions your Partner Business Org (PBO), enable Dev Hub before you create scratch orgs or packages. Dev Hub is disabled by default in a new PBO.

1.  Log in to your PBO.

2.  From Setup, in the Quick Find box, enter `Dev Hub`, and then select **Dev Hub**.

3.  Click **Enable Dev Hub**.

4.  If you want to create second-generation managed packages (2GP), select **Enable Unlocked Packages and Second-Generation Managed Packages**.

**important:** You can’t disable Dev Hub or second-generation packaging after you enable it. Enable them only in the org you plan to use as your Dev Hub.

The Dev Hub org owns your scratch orgs and packages. See [Enable Dev Hub Features in Your Org](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_setup_enable_devhub.htm) in the *Salesforce DX Developer Guide*.

## Next Steps

We review the case and contact you with next steps.

