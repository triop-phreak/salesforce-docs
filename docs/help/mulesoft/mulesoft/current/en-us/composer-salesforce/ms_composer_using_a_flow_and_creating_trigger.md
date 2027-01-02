---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 394197c8389db66c74b3567276de58064802c641d21a8d084048ec3a018d2b17
title: Using a Flow and Creating a Trigger
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/composer-salesforce/ms_composer_using_a_flow_and_creating_trigger.md
canonical_url: https://docs.mulesoft.com/composer-salesforce/ms_composer_using_a_flow_and_creating_trigger
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 394561fcc2636e1a087b04e3d6573436a26bece4e86e888c5cd98fef4805001b
description: MuleSoft Documentation Site
products:
  - Composer for Salesforce
latest: true
---
---
product: Composer for Salesforce
---

# Using a Flow and Creating a Trigger

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

You can use Composer to address integration problems in your organization by building and
configuring flows. In Composer, a _trigger_ is the flow’s sequence of actions. This is the first
step of a flow. Prior to creating a trigger, you must first create, clone, or import a flow.

## Create a Flow

You can create a new flow (from scratch or from template) or clone an existing flow.

### Create a New Flow From Scratch

To create a new flow from scratch:

1.  From the Composer **Home** page, click **Create New Flow > Create Flow from Scratch**.  
    Your flow is named automatically.

2.  Optionally, click the pencil icon next to **_flow name_** to rename the flow. Valid characters:
    A-Z, a-z, 0-9, space, hyphen ( - ), dot ( . ), and underscore ( \_ ).

3.  Click **Save**.

Now you are ready to create a flow trigger.

### Create a New Flow From Template

To create a new flow from template:

1.  From the Composer **Home** page, click **Create new Flow > Create Flow from Template**.

2.  Explore the template options and select the template you want to use.

3.  Ensure you meet the prerequisites and if so, click **Use this Template**.

4.  Configure your connections and information required by the flow.

5.  Click **Create flow**.

Now you are ready to use your flow. For more information about templates, refer to
[Build a Flow Using Templates](https://docs.mulesoft.com/composer-salesforce/ms_composer_build_a_flow_using_templates).

### Clone an Existing Flow

To clone an existing flow:

1.  From the **Composer Flows** tab, click the name of the flow you want to clone. Composer displays
    the **Flow Details** page.

2.  Click **Clone**.

3.  Composer copies the existing flow and opens the copy in the Flow Details page. Notice the flow
    is named **Copy of _original flow name_**.

4.  Optionally, click the pencil icon next to **Copy of _original flow name_** to rename the flow.
    Valid characters: A-Z, a-z, 0-9, space, hyphen ( - ), dot ( . ), and underscore ( \_ ).

5.  Click **Save**.

## Export a Flow

To export a flow as a JSON file:

1.  Open an existing flow.  
    The **<Flow Name>** page appears.

2.  Click **Edit**.

3.  Click the wrench icon > **Export**.  
    The flow is exported as a JSON file.

## Import a Flow

To import a flow as JSON file:

1.  [Create a new flow](#create-a-new-flow) or open an existing flow.  
    The **<Flow Name>** page appears.

2.  Click the wrench icon > **Import - Beta**.  
    The **Select Flow** dialog box appears.

3.  Click **Select flow**.  
    Your files appear.

4.  Navigate to and select the JSON file that you want to upload and then click **Open**.  
    The selected file appears in the **Select Flow** dialog box.

5.  In the **Connect with <Connector Name>** drop down, choose an existing connection or create a
    new one:

    - Click an existing connection to select it.

    - Click **Add new <Connector Name> Connection** to create a new connection and select it.

6.  Click **Import Flow**. Note that importing a flow will replace the existing flow.  
    The flow is imported and appears on the **<Flow Name>** page.

7.  Click **Save**.  
    The flow is imported.

## Refresh a Flow

When building a flow, you may need to refresh the flow to view updated data at either the object
level or the field level.

To refresh a object:

1.  Open the flow.

2.  Click the refresh icon in the upper right corner of the trigger or action card that you want to
    refresh.

    ![Refresh button for objects](/mulesoft/current/en-us/composer-salesforce/_images/images/composer_refresh_card.png) The cache for the object
    type is cleared and the new data is retrieved.

To refresh a field:

1.  Open the flow.

2.  Click the refresh icon in the bottom left corner of the trigger or action card.

    ![Refresh button for fields](/mulesoft/current/en-us/composer-salesforce/_images/images/composer_refresh_field.png) The cache for the field
    is cleared. The new value providers for the field are retrieved.

## Create a Flow Trigger

After you create or clone a flow, define the trigger: the event or time interval that starts the
flow. A trigger step is required to test or activate your flow.

To define a trigger based on an event:

1.  Open a flow if it is not already open. The **What Should Start This Flow?** dialog is displayed.

2.  Select the connector where the triggering event occurs. Your existing connections are displayed.

    You can choose an existing connection or create a new one:

    - Click an existing connection to select it.

    - Click **Add new _connector name_ Connection** to create a new connection and select it.  
      You can rename or delete connections from this dialog by clicking the gear icon.

3.  After you choose a connection, the trigger step displays:

    ![Trigger definition step](/mulesoft/current/en-us/composer-salesforce/_images/images/trigger-definition.png)

    Your trigger is named automatically. All triggers are named by combining the event or operation
    with the system name. For example, "On new record in Salesforce".

    - Optionally, you can rename the trigger. Valid characters: A-Z, a-z, 0-9, space, hyphen ( - ),
      dot ( . ), and underscore ( \_ ).

    - Choose an event that starts the flow. Supply additional information as requested.

    - Click **Save**.

## See Also

- [Mulesoft Composer for Salesforce: Overview](https://docs.mulesoft.com/composer-salesforce/ms_composer_overview)

- [MuleSoft Composer for Salesforce: Getting Started](https://docs.mulesoft.com/composer-salesforce/ms_composer_prerequisites)

- [Composer Connector Reference](https://docs.mulesoft.com/composer-salesforce/ms_composer_reference)

- [Knowledge Articles](https://help.salesforce.com/s/)
