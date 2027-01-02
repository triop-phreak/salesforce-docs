---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2061addad83ad19f7d250fd7fc83159225bdbf8fb2a4123d4de2f9f7aa43a5bc
title: Use Custom Views
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/pro/desktop/customview.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/en-us/customview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cf7829394f96dc7d99c88cf0f31a33c1d99191ff0e5437c130905ec99b9279bc
description: Create a custom view to save and share your modifications to a Tableau view and find custom views that others have saved.
products:
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Use Custom Views

A custom view is a shortcut to a specific state of interaction, such as filter selections and sorting, for a published viz. Custom views don't impact the underlying content. They're a good option if you find yourself adjusting the same filters or zooming into the same data every time you look at a viz.

Custom views aren't the same as web editing, which changes the underlying published content itself. See [Edit Tableau Views on the Web](https://help.tableau.com/current/pro/desktop/en-us/web_author_build_view.htm).

If the custom views are specifically for filter settings, consider using embedding filter parameters in a shared URL. See [Filter a published dashboard by editing the URL](https://www.thedataschool.co.uk/paul-hunt/filter-a-published-dashboard-by-editing-the-url) from [The Data School](https://www.thedataschool.co.uk/).

## Notes on custom views

- A custom view doesn't modify the content it's built on.
- Deleting the original content deletes its custom views.
- If the original content is updated or republished, the custom view is also updated.
    
    > [!TIP]
    > 
    > Some changes to the original content can break the custom view. See [Maintain Content with Custom Views](https://help.tableau.com/current/pro/desktop/en-us/customview_update.htm) for best practices on modifying content with custom views.
- If a user is removed from the site, any shared custom views they owned are also lost.
- Subscriptions and data-driven alerts based on custom views may be more fragile than those based on the original content.

**Note**: As of the 2022.3 release, Tableau replaced usernames in the custom view URL with IDs. Bookmarked URLs still work but are redirected to the new URL schema. This change is to add more company and user data protection.

## Create a custom view

Start by going to the individual view. Make whatever changes you want to capture in the custom view, such as selecting marks, filtering data, or changing sorts.

1. When you're ready to save the changes you've made as a custom view, select Save Custom View from the toolbar.
    
    **Note**: The Save Custom View button appears in the toolbar after any changes are made to the current view.
2. In the Save Custom View dialog, enter a name for the custom view.  
    If you choose a name already in use by an existing custom view, what happens next depends on your worksheet tabs.  
    **If your workbook has visible worksheet tabs,** saving overwrites the existing view.  
    **If your workbook doesn't have visible worksheet tabs**, an alert appears to warn you that another custom view with that name already exists. You must name the view a unique name to continue saving.
3. (Optional) Select Make it my default.
4. (Optional) Select Make visible to others. This makes the custom view available to everyone who can see the original content. However, there are several instances when this option isn't available:
    - The user is a Viewer site role.
    - The site's [User Visibility setting](https://help.tableau.com/current/server/en-us/user_visibility.htm#limit-user-visibility) is set to Limited.
    - The permission capability [Share Customized](https://help.tableau.com/current/server/en-us/permissions_capabilities.htm#workbooks) is denied on the workbook.
5. Save your changes.

## Find a custom view

### From a view

When you're looking at a viz, you can change to a different custom view by selecting the View icon in the toolbar. If there's room in the toolbar, the name of the custom view you're looking at is shown.

Any custom views you've made, and all visible custom views made by other users, appear in the list.

### From the workbook

When you're looking at content at the workbook level, use the Custom Views tab to see all the available custom views for that workbook.

![Table of custom views with names, actions, original view, and owner information. The context menu is expanded for one of the views in the list, revealing the options to change owner or delete.](/tableau/next/en-us/pro/desktop/en-us/Img/customviews_tab.png)

## Set a default custom view

After you've found or made a custom view, you make it the default you see when you open that viz.

1. Select the View icon in the toolbar.
2. Check the Set this view a your default option.
3. Close the dialog to save.

The next time you open that viz, you'll land on that custom view.

## Share a custom view

By default, custom views are private and only appear for the user who created them.

**Note**: Users with a Viewer site role can't make custom views visible to others. However, they can share a custom view by copying and sharing the URL.

Users with a site role of Explorer or higher can set a custom view as visible to others. This setting allows anyone with access to the original content to see the custom view.

To change an existing private custom view to be visible to others (or to make a visible view private):

1. Select the View icon in the toolbar.
2. Toggle the eye icon to the view you want to share to the desired state.
3. Close the dialog to save.

The eye with a slash ![The Hide Custom Views icon, which is an eye with a diagonal line through it.](/tableau/next/en-us/pro/desktop/en-us/Img/customviews_hide.png) indicates the view is private to you. The eye ![Show Custom Views icon, which is an open eye symbol.](/tableau/next/en-us/pro/desktop/en-us/Img/customviews_show.png) indicates the view is visible to others.

## Delete a custom view

To delete a custom view:

1. Select the View icon in the toolbar.
2. Select the trash icon of the view you want to delete.
3. Confirm that you want to delete the view.

### Take care when deleting

If you're the owner of a custom view that's visible to others, remember it's deleted for everyone if you delete it.

Deleting a custom view also deletes any subscriptions or data-driven alerts based on that custom view.

## Manage custom views

Administrators can change ownership for custom views and delete custom views created by other users, unless [user visibility](https://help.tableau.com/current/server/en-us/user_visibility.htm) is set to limited for the site.

Custom views can be managed for a piece of content or for a specific user.

1. Go to the Custom Views tab for the workbook or user.
2. Use the action menu to change the owner or delete the custom view.

![Table of custom views with names, actions, original view, and owner information. The context menu is expanded for one of the views in the list, revealing the options to change owner or delete.](/tableau/next/en-us/pro/desktop/en-us/Img/customviews_tab.png)

> [!TIP]
> 
> It's a best practice to change ownership of any custom views belonging to a user before removing them from the site. Deleting a user also deletes their custom views, including public views others may be using.

### Safely change content with custom views

If you modify a view that has custom views (or the data source the view is built on), be aware that certain changes can break custom views. For more information, see [Maintain Content with Custom Views](https://help.tableau.com/current/pro/desktop/en-us/customview_update.htm).

## Other articles in this section