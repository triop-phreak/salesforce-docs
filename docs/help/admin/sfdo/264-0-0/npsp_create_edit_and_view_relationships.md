---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3df94c950f7760c6307ce52460c02fec431fbdb520da47c7fd136830cc0307c7
title: Create, Edit, and View Contact Relationships
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_create_edit_and_view_relationships.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_create_edit_and_view_relationships.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 200d19bb6a949b876ecad456e19e9a0424554991c45dd1f1642baeccb4217fef
description: Relationships in Nonprofit Success Pack connect one Contact to another. When you create these connections, you can also define the type of relationship (Friend, Family, Mother, Daughter, and so on), and the relationship status (Current, Former).
products:
  - Nonprofit
release: "264"
---
# Create, Edit, and View Contact Relationships

Relationships in Nonprofit Success Pack connect one Contact to another. When you create these connections, you can also define the type of relationship (Friend, Family, Mother, Daughter, and so on), and the relationship status (Current, Former).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note

Watch the Nonprofit Salesforce How-To Series video: [Manage Relationships](https://www.youtube.com/watch?v=QCmRl8YZGdY).

- **[Overview](https://help.salesforce.com/s/articleView?id=sfdo.npsp_create_edit_and_view_relationships.htm&release=264.0.0&type=5)**  
    Relationships in Nonprofit Success Pack connect one Contact to another. (This is different from Affiliations, which connect Contacts with Organizations.) When you create these connections, you can also define the type of relationship (Friend, Family, Mother, Daughter, and so on), and the relationship status (Current, Former).
- **[Create a New Relationship Record](https://help.salesforce.com/s/articleView?id=sfdo.npsp_create_edit_and_view_relationships.htm&release=264.0.0&type=5)**  
    Create a Relationship to track how two contacts are related, such as the relationship between a parent and child. The Relationship record determines the Opportunity Contact Role when you create an Opportunity.
- **[Edit an Existing Relationship](https://help.salesforce.com/s/articleView?id=sfdo.npsp_create_edit_and_view_relationships.htm&release=264.0.0&type=5)**  
    Update a Relationship, such as changing its status from Current to Former. When you modify a Relationship, NPSP automatically updates the Reciprocal Relationship so that both records are accurate.
- **[View Relationships with the Relationships Viewer](https://help.salesforce.com/s/articleView?id=sfdo.npsp_create_edit_and_view_relationships.htm&release=264.0.0&type=5)**  
    The Relationships Viewer provides a visual representation of how your Contacts are connected. By default the Relationships Viewer shows connections for a single Contact, but you can show second- and third-level relationships as well.

## Overview

Relationships in Nonprofit Success Pack connect one Contact to another. (This is different from Affiliations, which connect Contacts with Organizations.) When you create these connections, you can also define the type of relationship (Friend, Family, Mother, Daughter, and so on), and the relationship status (Current, Former).

When you create a Relationship in the Nonprofit Success Pack, it automatically creates a “reciprocal relationship,” which reflects this same relationship in the other direction. For example, if you create a relationship from Roberto's Contact record, and specify Valentina as his wife, Valentina's Contact record will also reflect that she has a husband, Roberto. Reciprocal Relationships ensure that relationship types are accurate, no matter where you're viewing them from.

Relationship behavior in Nonprofit Success Pack is controlled by your Relationships Settings. To learn more about these settings and the adjustments you can make, see [Manage Relationships Settings](https://help.salesforce.com/s/articleView?id=sfdo.npsp_manage_relationships_settings.htm&release=264.0.0&type=5 "This administrator-level document explains Relationships settings and how they affect Relationship behavior.").

## Create a New Relationship Record

Create a Relationship to track how two contacts are related, such as the relationship between a parent and child. The Relationship record determines the Opportunity Contact Role when you create an Opportunity.

1. Navigate to the Contact you want to create the Relationship for.
2. Click the Related tab, then scroll to the Relationships related list.
3. Click **New**.
    
    ![Relationships related list on Contact with New button highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/rel_new_relationship.png)
4. Enter the new Relationship information.
    
    ![New Relationship window: Contact = Jasmine Jones, Related Contact = Kailyn Jones, Type=Parent, Status=Current.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/rel_new_rel_window.png)
    
    **Contact**—NPSP auto-populates this field with the name of the Contact the Relationship record is connected to.
    
    **Related Contact**— Specifies the Contact who's related to the person in the Contact field.
    
    **Type**—Specifies how the Related Contact is connected to the Contact. In this example, Kailyn Jones is Jasmine Jones' parent.
    
    **Status**—Specifies whether this is a current or former relationship.
    
    **Related Opportunity Contact Role**—The Opportunity Contact Role assigned to the Related Contact when you create an Opportunity for the Contact in this Relationship. To learn more about how this feature works, see [Automated Soft Credits](https://help.salesforce.com/s/articleView?id=sfdo.npsp_automated_soft_credits.htm&release=264.0.0&type=5 "Configure NPSP to create soft credits automatically.").
    
    **Description**—A place to add additional information about the relationship.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_important.png)
    
    Important The Relationship Type describes the Related Contact's relationship to the Main Contact, not the Main Contact's relationship to the Related Contact.
5. Click **Save**.

Once the Relationship record is saved, NPSP automatically creates a reciprocal Relationship attached to the Related Contact's record, and populates the Relationship Explanation field.![Relationship related list as seen from the Related Contact's record, with the Relationship Explanation: Jasmine Jones is Kailyn Jone's Child.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/rel_relexplanation2.png)

## Edit an Existing Relationship

Update a Relationship, such as changing its status from Current to Former. When you modify a Relationship, NPSP automatically updates the Reciprocal Relationship so that both records are accurate.

To modify an existing Relationship:

1. Navigate to the Contact record whose Relationship you want to edit.
2. Click the Related tab, and scroll to the Relationships related list.
3. In the row for the Relationship you want to update, click ![Show more actions icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/resources-product/images/show_more_actions_icon.png), then select **Edit.**
    
    ![Edit is highlighted on the list.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/rel_choose_edit.png)
4. When you're finished editing, click **Save**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note When you update a Relationship record, NPSP automatically updates the Reciprocal Relationship to keep the two records in sync. For example, if you change the status of the Relationship record from Current to Former, NPSP updates the status to Former on the Reciprocal Relationship record.

## View Relationships with the Relationships Viewer

The Relationships Viewer provides a visual representation of how your Contacts are connected. By default the Relationships Viewer shows connections for a single Contact, but you can show second- and third-level relationships as well.

To launch the Relationships Viewer:

1. Navigate to the Contact whose relationships you want to see.
2. On the Lightning Actions menu, click (![(show more actions icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/resources-product/images/show_more_actions_icon.png)), then select **Relationships Viewer**.
    
    ![List of Lightning Actions with Relationships Viewer highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/rel_select_rel_viewer2.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note If you don't see the Relationships Viewer option, add it to the Contact page layout. See [Add the Relationships Viewer to the Contact Page Layout](https://help.salesforce.com/s/articleView?id=sfdo.npsp_configure_contacts.htm&release=264.0.0&type=5 "Find out more about configuring contacts.") for more information.

The Relationships Viewer displays the Contact you started from (the "base Contact", shown in purple), along with that Contact's connections.

![Relationships Viewer showing Contact Kailyn Jones, with connections to four related Contacts.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/rel_viewer1.png)

To see additional relationships, click any of the related Contacts. In this example, clicking Valencia Robledo displays her two additional connections:

![Relationships Viewer showing Contact Valencia Robledo connected to two additional Contacts.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/rel_viewer2.png)

Your Salesforce admin can enable Tabular View for Relationships Viewer. Tabular View shows relationship information in a nested table and is better for users of assistive technology like screen readers. Additionally, some users simply prefer the tabular view to the graphical one.

Click each Contact name to expand the list of relationships for that Contact.

![Relationships Viewer Tabular View](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/tabular-relationship-viewer.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note Special thanks to Brian Pickett, who contributed to this documentation.