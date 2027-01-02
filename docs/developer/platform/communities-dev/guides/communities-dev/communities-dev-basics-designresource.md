---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 47d6ffe2f5cb2e2b6434ccea313d60ab403c566753a57c633cefefc2524cf7bc
title: Expose Component Attributes in Experience Builder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/communities-dev/guides/communities-dev/communities-dev-basics-designresource.md
canonical_url: https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-basics-designresource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad9d0eed55316c3de030929e939073c394123d88a3b7650773d40f5e38c5c38f
products:
  - Experiences
---

# Expose Component Attributes in Experience Builder

You use a design resource to control which attributes are exposed in Experience Builder. A design resource lives in the same folder as your component. It describes the design-time behavior of the Aura component—information that visual tools need to display the component in a page or app.

To make an Aura component attribute available for administrators to edit in Experience Builder, add a `design:attribute` node for the attribute in the design resource. When you mark an attribute as required, it automatically appears in Experience Builder, unless it has a default value assigned to it.

You must specify required attributes with default values and attributes not marked as required in the component definition in the design resource to make them appear for users. A design resource supports attributes only of type `int`, `string`, or `boolean`.

For drag-and-drop components, exposed attributes appear in the component’s properties panel.

![Properties panel](https://developer.salesforce.com/media/communities-dev/design_resources1.png)

For theme layout components, exposed attributes appear when the theme layout is selected in the **Settings** | **Theme** area.

![Theme area](https://developer.salesforce.com/media/communities-dev/design_resources2.png)

**See Also**  


-   [*Lightning Aura Components Developer Guide*: Aura Component Bundle Design Resources](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/components_config_for_app_builder_design_files.htm)

