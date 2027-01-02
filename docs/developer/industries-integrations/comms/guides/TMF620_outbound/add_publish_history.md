---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9bd20c5f84038876e40c2c732c85b9b89afef0f702299eab700bec321c41c8ad
title: Add Publish History Tab to Product Designer
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/TMF620_outbound/add_publish_history.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/add_publish_history.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c12964d9c8aa7043f931ea6dc682117bb434d0473f36b6ece69ab37f65dd4cfc
products:
  - Communications
---
# Add Publish History Tab to Product Designer

Ensure that the user is assigned with a permission set that has the custom permission `TMF 620 Outbound` added.
See [Custom Permission Set and Product Publish Event](https://developer.salesforce.com/docs/comms/guides/TMF620_outbound/product_publish_event.md).

1. Click **your name**. Click **Switch to Lightning Experience**.
2. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
3. Select `TMF Catalog Manager` permission set.
4. Click **Object Settings** available under Apps section.
5. Click `Product Publish Events` object, then click **Edit**.
6. Make the tab settings as `visible`.
7. Click **Save**

Perform the following steps to add publish history tab to the product designer view.

1. From Setup, in the Quick Find box, enter App Builder in the Quick Find box, then select **Lightning App Builder**.
2. Select Edit option under Actions for the `Default Product Console Record Page`.
3. Click **DETAILS** tab. Click **Add Tab** button. A tab called `Details` is added automatically.
   ![Details](https://developer.salesforce.com/media/details.png "Details")
4. Change the Tab label to custom and input the custom label as `Publish History`.
   ![Details Tab](https://developer.salesforce.com/media/details_custom.png "Details Tab")
5. Click **Done**.
6. Click **Publish History** tab to add the component(s).
7. Drag the `Related List Single` component onto the component section.
8. Click on the component its properties. Perform the following changes.
   - Change `Related List` to `Product Publish Events`
   - Change `Related List Type` to `Enhanced List`
   - Uncheck `Show list view action bar` option
     ![Publish Events](https://developer.salesforce.com/media/publish_events.png "Publish Events")
     ![Uncheck](https://developer.salesforce.com/media/uncheck.png "Uncheck")
9. Click **Save.**

Perform following steps for activation.

1. Click **Activation**.
2. Ensure that Product Console is set as Org default. Verify if Vlocity Product Designer is assigned as App Default.
3. Click on App, Record Type, and Profile.
4. Click on Add Assignments.
5. Click on Product Designer
6. select Master, Product, Product Template then click on Next 4.
7. Select **System Administrator > Next > Save**.

Perform the following steps if you do not find any attributes displayed for the Product History tab.

1. From Setup, in the Quick Find box, enter profiles in the Quick Find box, then select **Profiles**.
2. Select the profile form which you have logged in.
3. Under the Standard Object Layouts, search for Product and click **View Assignment**.
   ![View Assign](https://developer.salesforce.com/media/view_assgn.png "View Assign")
4. Select your respective Profiles and Record Types. Select **Related Lists** as shown in the following figure.
   ![related list](https://developer.salesforce.com/media/related_list.png "related list")
5. If Product Publish Events is not present under Related Lists, drag and drop Publish Publish Events layout from the table to the Related Lists.
6. Click on the wrench icon and select all the attributes and the order in which you want to display the records. Click **OK**.
   ![event tab](https://developer.salesforce.com/media/event_tab.png "event tab")

From Publish History tab, now you should be able to view all the attributes in the selected order.
