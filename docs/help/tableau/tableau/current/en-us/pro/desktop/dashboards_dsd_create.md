---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 71ea2687752f274de73aeb2a5e21059797452fc010f7e125901606e142b03ccb
title: Create Dashboard Layouts for Different Device Types
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/dashboards_dsd_create.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/dashboards_dsd_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1a26bd28ca7e454b1681550a72409a580148c7a83c29c8dbea732bda93ea414b
description: Create device-specific dashboard layouts optimized for phone, tablet, and desktop screens.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Create Dashboard Layouts for Different Device Types

Dashboards can include layouts for different types of devices that span a wide range of screen sizes. When you publish these layouts to Tableau Server or Tableau Cloud, people viewing your dashboard experience a design optimized for their phone, tablet, or desktop. As the author, you only have to create a single dashboard and deliver a single URL.

![Two smartphone screens displaying charts of business metrics.](/tableau/current/en-us/pro/desktop/en-us/Img/mobile_dsds.png)

**Tip:** In addition to optimizing layouts for mobile, [Optimize Workbook Performance](https://help.tableau.com/current/pro/desktop/en-us/performance_tips.htm) to better meets the needs of mobile users, who often have limited bandwidth and are in a hurry.

## How the Default dashboard relates to device layouts

Device layouts appear on the Dashboard tab, under Default. Initially, each device layout contains every item in the Default dashboard and derives its size and layout from Default as well.

Think of the Default dashboard as the parent, and the device layouts (desktop, tablet, and phone) as its children. Any view, filter, action, legend or parameter that you want to add to a device layout must first exist in the Default dashboard.

### Phone layouts and the Default dashboard

To save time with a unique Phone layout option that automatically reflects changes to the Default dashboard, either click the open lock icon ![Dashboard unlock icon, represented by an unlocked gray padlock symbol.](/tableau/current/en-us/pro/desktop/en-us/Img/dashboard_dsd_manual_phone_lock.png), or choose Auto-Generate Layout from the pop-up menu.

![Dashboard unlock icon and context menu expanded, with the Auto-Generate Layout option selected.](/tableau/current/en-us/pro/desktop/en-us/Img/dashboard_dsd_automatic_phone_new.png)

If you instead click the closed lock icon ![Dashboard lock icon, represented by a locked gray padlock symbol.](/tableau/current/en-us/pro/desktop/en-us/Img/dashboard_dsd_automatic_phone_lock.png) or choose Edit Layout from the menu, the Phone layout becomes fully independent, so you'll need to manually add and arrange items to reflect changes to the Default dashboard.

![Dashboard with the lock icon selected for Phone, and the Edit Layout option selected from the dropdown.](/tableau/current/en-us/pro/desktop/en-us/Img/dashboard_dsd_manual_phone.png)

### Desktop and Tablet layouts and the Default dashboard

Unlike Phone layouts, you need to manually add Desktop and Tablet layouts to a dashboard. Desktop and Tablet layouts are always fully independent from the Default dashboard, so each device layout can contain a unique arrangement of objects.

![A dashboard with settings for tablet layout and size.](/tableau/current/en-us/pro/desktop/en-us/Img/dashboard_dsd8.png)

## Automatically add phone layouts

Two options let you automatically add phone layouts:

- To create phone layouts whenever you open old dashboards that lack them, choose Dashboard > Add Phone Layouts to Existing Dashboards
- To create phone layouts whenever you create a new dashboard, choose Dashboard > Add Phone Layouts to New Dashboards. (This option is on by default.)

## Preview and manually add device layouts

1. Open a dashboard.
2. On the Dashboard tab on the left, click Device Preview.
    
    ![Tableau Dashboard with device preview option highlighted.](/tableau/current/en-us/pro/desktop/en-us/Img/dashboard_dsd2.png)
    
    In device preview mode, these options appear above the dashboard:
    
    ![Device Preview toolbar with options for toggling device type and model.](/tableau/current/en-us/pro/desktop/en-us/Img/dashboard_dsd14.png)
3. Take a moment to click through the Device types and Models and explore the different screen sizes. Then set these options:
    
    - To see how the dashboard will look in landscape vs. portrait mode, click ![Rotate screen icon.](/tableau/current/en-us/pro/desktop/en-us/Img/dashboard_dsd6.png). Usually, landscape is optimal for tablets and portrait is best for phones.
    - Select Tableau Mobile app to see how the dashboard will look with the app instead of the browser. This option is available for iOS or Android devices and shrinks the dashboard slightly, leaving space for the app controls.
4. Choose a Device type, such as Tablet.
    
    ![Tableau Dashboard option for device preview with Tablet highlighted.](/tableau/current/en-us/pro/desktop/en-us/Img/dashboard_dsd5.png)
5. In the upper-right corner, click the Add Layout button for the device type you selected (for example, Add Tablet Layout).
    
    ![Tableau Dashboard option to Add Tableau Layout.](/tableau/current/en-us/pro/desktop/en-us/Img/dashboard_dsd7.png)
6. Add an additional layout by selecting a new Device type and clicking Add Layout.
    
    ![Device Preview with the Phone device type selected.](/tableau/current/en-us/pro/desktop/en-us/Img/dashboard_dsd15.png)
    
    Creating a layout for each device type gives you the most control over your users' experience as they view your dashboard from different devices. After you publish a dashboard with all three layouts, users won't see the default dashboard layout; instead, they'll always see the appropriate device-specific layout.
    
    ![Tableau Dashboard option for device preview with Desktop highlighted.](/tableau/current/en-us/pro/desktop/en-us/Img/dashboard_dsd20.png)

**Note**: If you make changes to a view, double-check related devices layouts to ensure that they look as you expect.

## Customize a device layout

After you've added a device layout to your dashboard, you can start rearranging objects to create the look you want.

1. For Desktop and Tablet layouts, click Custom:
    
    ![Dashboard with the Custom layout for tablet option selected.](/tableau/current/en-us/pro/desktop/en-us/Img/dashboard_dsd_manual_desktop_or_tablet.png)
    
    For Phone layouts, either click the lock icon ![Dashboard lock icon, represented by a locked gray padlock symbol.](/tableau/current/en-us/pro/desktop/en-us/Img/dashboard_dsd_automatic_phone_lock.png), or choose Edit Layout from the pop-up menu:
    
    ![Dashboard with the lock icon selected for Phone, and the Edit Layout option selected from the dropdown.](/tableau/current/en-us/pro/desktop/en-us/Img/dashboard_dsd_manual_phone.png)
2. Anything you can add to your layout is listed on the left, under Layout. If an item has a blue check mark, it means that it's part of the device layout that you're currently working on.
    
    ![Custom tablet layout pane with bar chart highlighted.](/tableau/current/en-us/pro/desktop/en-us/Img/dashboard_dsd12.png)
3. If you remove an item, it's only removed from the current device layout. It still exists on the default dashboard and can be added to the device layout again.
    
    ![A line chart on a dashboard with option to remove the view from a tablet.](/tableau/current/en-us/pro/desktop/en-us/Img/dashboard_dsd9.png)
4. Click through the Device model options to see how the layout will appear on different models.
    
    ![Device model menu with the iPad (1024X768) option selected.](/tableau/current/en-us/pro/desktop/en-us/Img/dashboard_dsd11.png)
    
    Ultimately, it's the size of the web browser that loads the dashboard that determines which layout appears on the device. For details, see [Confirm which layout a device will display](#Confirm).
5. At left, explore the options under Size.
    
    ![Tablet size configuration options with fit all selected.](/tableau/current/en-us/pro/desktop/en-us/Img/dashboard_dsd13.png)
    
    **Default**: The height and width of the device layout mimics whatever the default dashboard is using. For example, if you're creating a tablet layout and the default dashboard is set to a fixed size of Desktop Browser (1000 x 800), setting Size to Default for the tablet layout will make it use 1000 x 800 as well.
    
    **Fit all**: All items are automatically resized to fit the device frame size. The device frame size is determined by the Device type, Model, and orientation (portrait or landscape) settings.
    
    **Fit width** (recommended for phones): Items are automatically resized to fit the width of the device frame, but the height is fixed. This is a great option for phone layouts and vertical scrolling.

## Optimize for phones

The small screens of mobile phones benefit from further optimization. Try these techniques.

### Optimize manual phone layouts

If you've chosen to edit a phone layout yourself, you can quickly optimize the placement of filters, remove white space, and more. On the Dashboard tab, click the pop-up menu to the right of Phone, and select Optimize Layout.

![Dashboard with the unlock icon selected for Phone, and the Optimize Layout option selected from the dropdown.](/tableau/current/en-us/pro/desktop/en-us/Img/dashboard_dsd_optimize_phone.png)

Be aware that this command only rearranges items currently in the phone layout. If you want to continuously update the phone layout to reflect all changes to the default dashboard, select Auto-Generate Layout.

### Add links that trigger instant messages and phone calls

To let phone users quickly contact key people about dashboard content, add [URL actions](https://help.tableau.com/current/pro/desktop/en-us/actions_url.htm) to objects that automatically trigger SMS messages and telephone calls. Use the link format `sms:_phone-number_` or `tel:phone-number`. Be sure to include country and area codes if necessary.

### Create phone-specific versions of views

Create duplicates of certain views in the default dashboard—one optimized for desktop viewing and a second optimized for phones.

1. Go to the worksheet for a view, click its tab, and select Duplicate Sheet.
    
    ![Context menu with the Duplicate Sheet option selected.](/tableau/current/en-us/pro/desktop/en-us/Img/dashboard_dsd16.png)
2. Customize the view for mobile viewing.
    
    For maps for example, you may want to zoom in to a specific region by default, or you may want to disable panning, zooming, and other functionality. See [Customize How People Interact with your Map](https://help.tableau.com/current/pro/desktop/en-us/maps_customize_interaction.htm).
    
    ![Map Options window with options for configuring map units, allowing pan and zoom, showing map search, and showing view toolbar.](/tableau/current/en-us/pro/desktop/en-us/Img/dashboard_dsd17.png)
3. Now add the new view to the default dashboard so that it can be available to the device layouts you're creating.

### Shorten titles

Short titles work best for mobile viewing. To edit a title, double-click it.

### Optimize white space

White space is another visual element to consider. While screen real estate on a phone is scarce and you want to make the most of it, you may also want to provide additional safe places for your users to tap or initiate scrolling, so they don't select filters and other items unintentionally.

To add white space, use padding or Blank objects. For more information, see [Size and Lay Out Your Dashboard](https://help.tableau.com/current/pro/desktop/en-us/dashboards_organize_floatingandtiled.htm).

## Publish the dashboard

1. Click Server > Publish Workbook. If you're not already signed in, you're prompted for your credentials.
2. In the Publish Workbook to Tableau Server dialog box, make sure the Show sheets as tabs check box is cleared.
    
    ![More Options dialog with options to show sheets as tabs, show selections, and  include external files.](/tableau/current/en-us/pro/desktop/en-us/Img/dashboard_dsd21.png)
    
    When this check box is selected for device-specific dashboards, the tabs' sizing requirements interfere with the server's ability to correctly detect the size of the web browser and load the correct layout.
3. Click Publish.

## Test the dashboard

After you publish the dashboard to Tableau Server or Tableau Cloud, test the dashboard by viewing it from different browser sizes.

1. Open the dashboard on Tableau Server or Tableau Cloud.
2. In the upper-right corner of the page, click Share and copy the contents of the Link text box.
    
    ![Options for editing, sharing, and embedding a dashboard view.](/tableau/current/en-us/pro/desktop/en-us/Img/dashboard_dsd22.png)
3. Paste the string into a web browser URL. The string should include the following: `embed=y`
4. With the embed code string as your browser URL, test the different layouts by changing the size of your web browser window and refreshing it.

## Confirm which layout a device will display

The dashboard layout a device displays is based on the smallest dimension (height or width) of the iframe in which the Tableau view appears. This height or width is the iframe's CSS pixel size not the device's screen resolution, which might be larger than the pixel size. Sometimes Desktop, Tablet, or Phone layouts may appear on other types of devices. For example, a Tablet layout may appear on a desktop computer if the display or browser window is small.

<table style="width: 100%;"><colgroup><col> <col></colgroup><tbody><tr><th style="text-align: left;">If the smallest iframe dimension is ...</th><th style="text-align: left;">This device layout appears ...</th></tr><tr><td>500 pixels or less</td><td>Phone</td></tr><tr><td>Between 501 and 800 pixels</td><td>Tablet</td></tr><tr><td>Greater than 800 pixels</td><td>Desktop</td></tr></tbody></table>

If Tableau Cloud and Tableau Server users find a Phone or Tablet layout too limiting, they can use the display settings button in the toolbar to view the Desktop layout. This button is a toggle that allows you to switch between Desktop and Mobile layouts. The button placement varies depending on the device you are viewing the dashboard on.

![Display options](/tableau/current/en-us/pro/desktop/en-us/Img/desktop_mobile_layout2.png)

Display settings on a desktop device

![Display options](/tableau/current/en-us/pro/desktop/en-us/Img/desktop_mobile_layout.png)

Display settings on a tablet

![Display options](/tableau/current/en-us/pro/desktop/en-us/Img/desktop_mobile_layout3.png)

Display settings on a phone