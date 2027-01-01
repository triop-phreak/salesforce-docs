---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6608720980ac3de735dbb8f4015525b6eb6975a2433dd972e11bed5a6818f6e9
title: Create a Custom Navigation Menu Component
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwr-node/exp-cloud-lwr/guides/exp-cloud-lwr/get-started/get-started-navigation.md
canonical_url: https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/get-started-navigation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9c4d18f30504ee8d0afe764f326dde8b288f1ea7aefb386aba7894bad14cfbc8
products:
  - Experiences
---

# Create a Custom Navigation Menu Component

The Build Your Own (LWR) template includes a Navigation Menu component that you can customize for the desktop and mobile versions of your site. If you prefer to create your own component, we recommend that you create a custom Lightning web component with an Apex controller to get the navigation items.

## Step 1: Configure a Navigation Menu

To create a custom navigation menu component in Experience Builder, go to **Settings** | **Navigation**, and click **Add Navigation Menu**. In the Menu Editor, you can add navigation items targeting specific sites pages.

![Menu Editor](https://developer.salesforce.com/media/exp-cloud-lwr/lwr_navmenu.png)

Adding navigation items creates the [NavigationLinkSet](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_navigationlinkset.htm) object and its corresponding [NavigationMenuItems](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_navigationmenuitem.htm).

**note:** LWR templates (Build Your Own and Microsite) don’t include generic record pages. So if you create an object or global action type menu item that links to a Salesforce object, make sure that you also create the corresponding object pages. If you don't create the associated object pages, end users don’t see anything if they click the menu item.

## Step 2: Implement the Apex Controller

To fetch the navigation menu for your component, you can implement an Apex controller that uses the Connect API to get the NavigationMenuItems for the NavigationLinkSet you created in the Menu Editor.

**tip:** See an example of this Apex controller in `lightningNavigation/force-app/main/default/classes` in the [code sample files](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/intro/intro-resources.md#code-sample-files).

In the example, we pass in:

-   `navigationLinkSetMasterLabel`, or the menu name, to look up the NavigationLinkSet.DeveloperName for the nav menu of the current site
-   `publishStatus` to get the correct NavigationMenuItems for a published site or for a site in draft mode
-   `addHomeMenuItem` to determine whether the Home menu item must be included in the data
-   `includeImageUrl` to determine whether the data must include image URLs

## Step 3: Implement the Navigation Menu Component

To implement your Navigation Menu component, use the code samples provided.

**tip:** See an example of a Navigation Menu component in `lightningNavigation/force-app/main/default/lwc/navigationMenu` in the [code sample files](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/intro/intro-resources.md#code-sample-files).

Here are some pointers on how the sample component is set up.

-   JavaScript: To get data into the Lightning web component, we must [import the Apex controller using the wire annotation](https://developer.salesforce.com/docs/component-library/documentation/lwc/apex).
-   JavaScript: To get the `publishedState` for the Apex controller, we can import the `CurrentPageReference` from [lightning/navigation](https://developer.salesforce.com/docs/component-library/bundle/lightning-navigation/documentation) and check whether the menu is published.
-   XML: We can expose the Navigation Menu Name through the property in the `targetConfig` of the `js-meta.xml` file.
-   JavaScript: To navigate between pages, make sure to reference [lightning/navigation](https://developer.salesforce.com/docs/component-library/bundle/lightning-navigation/documentation) and the [various page types that are supported](https://developer.salesforce.com/docs/component-library/documentation/lwc/lwc.use_navigate_page_types).

**See Also**  


-   [*Lightning Web Component Reference:* Navigation](https://developer.salesforce.com/docs/component-library/bundle/lightning-navigation/documentation)
-   [*Video:* Use lightning-navigation in LWR Sites](https://www.youtube.com/watch?v=ydoPcylavmM&list=PLgIMQe2PKPSJXw3x0cPTJhzNyLBgpZV5a&index=6)

-   [*Video*: Build Custom Navigation and Footers for LWR Sites](https://youtu.be/8WpdllWm__o)

