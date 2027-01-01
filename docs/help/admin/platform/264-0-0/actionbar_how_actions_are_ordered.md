---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86dae672fdbe74acf59dc9e41e464a1db66118e7f587d7114900acb5166dba7e
title: How Predefined Actions Are Ordered in the Salesforce Mobile App Action Bar and List Item Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/actionbar_how_actions_are_ordered.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.actionbar_how_actions_are_ordered.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f98cf1a1239ba1e951471eb37dc1b904cfbc27b282e48d829487c81d54185ebf
description: Your org’s page layouts and publisher layouts control the order in which actions appear in the Salesforce mobile app action bar and list item actions. If you don’t customize the actions in the action bar on a page layout or global publisher layout, Salesforce predefines the location of key actions.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# How Predefined Actions Are Ordered in the Salesforce Mobile App Action Bar and List Item Actions

Your org’s page layouts and publisher layouts control the order in which actions appear in the Salesforce mobile app action bar and list item actions. If you don’t customize the actions in the action bar on a page layout or global publisher layout, Salesforce predefines the location of key actions.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_important.png)

Important Predefined actions apply to the Salesforce mobile app action bar only if you _haven’t_ customized the Salesforce Mobile and Lightning Experience Actions section of an object’s page layout or a global publisher layout.

Predefined actions are derived from the Quick Actions in the Salesforce Classic Publisher section of the object page layout or global publisher layout.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d51097e45">Layout</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d51097e48">Behavior</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Layout" class="slds-cell-wrap" style="vertical-align:top;" headers="d51097e45 ">On object page layouts, when the Salesforce mobile app section isn’t
            customized.</td>

          <td data-label="Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d51097e48 ">
            <p>If you customized the Quick Actions in the Salesforce Classic Publisher section,
              the quick actions in the action bar reflect those customizations.</p>
            <p style="margin-bottom:0;">If you didn’t
              customize either section, the quick actions in the action bar come from the Quick
              Actions in the Salesforce Classic Publisher section of the global publisher
              layout.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Layout" class="slds-cell-wrap" style="vertical-align:top;" headers="d51097e45 ">On global publisher layouts, when the Salesforce mobile app section isn’t
            customized.</td>

          <td data-label="Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d51097e48 ">
            <p>If you customized the Quick Actions in the Salesforce Classic Publisher section,
              the quick actions in the action bar reflect those customizations.</p>
            <p style="margin-bottom:0;">If you didn’t
              customize either section, the quick actions in the action bar for global pages
              default to a Salesforce predefined set.</p>
          </td>

        </tr>
      </tbody>
    </table>

Here’s the breakdown of which actions are contained in each group for each object or page. Keep in mind these considerations.

- The predefined actions in the action bar, list item actions, and associated action menus are divided into groups. The arrangement of these groups is fixed.
- Unless they’re in an ordered list, the order of actions within the groups can vary based on the object and the actions present on the global publisher layout or on an object’s page layout.
- Some actions are in fixed positions. Actions in a numbered list appear in this fixed position in the action bar, list item actions, and in the respective action menus.
    - For example, for the Account object, the standard Chatter Post action is in the fourth position. This position is fixed. Regardless of where you put the Post action in the account page layout, Post always displays in the fourth position.
    - However, deletion of actions is respected. So in our example, if you delete the Post action from the account page layout, the remaining actions move up and you see Edit in the fourth position.
- Some action groups aren’t supported for every object or page.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note Actions on list view items reflect only the predefined set of actions for that object. For example, let’s say you’re viewing the All Accounts list in the Salesforce mobile app. If you swipe left on an account item in the list, you see a set of actions. Those actions come from the predefined list of actions for accounts in this chart. You always see Call, Edit, and Delete. The other actions on the list view item follow the order and rules defined for the action groups in the chart.

Account Object  
| Action Group | Predefined Actions |
| --- | --- |
| 1 | 1\. Call, 2. New Task, 3. New Event, 4. Post |
| 2 | Edit |
| 3 | The remaining quick actions from the Quick Actions in the Salesforce Classic Publisher section of the Account page layout. If that section isn’t customized, the remaining quick actions are inherited from the Quick Actions in the Salesforce Classic Publisher section of the _global publisher layout_. |
| 4 | Custom buttons that are supported in the Salesforce mobile app, in the order defined on the page layout.\* |
| 5 | The remaining standard buttons that are supported in the Salesforce mobile app, in the order defined on the page layout. |
| 6 | Send Text (if the Phone field is populated), View Website (if the Website field is populated) |

Case Object  
| Action Group | Predefined Actions |
| --- | --- |
| 1 | Actions from the Quick Actions in the Salesforce Classic Publisher section of the Case page layout. If that section isn’t customized, quick actions are inherited from the Quick Actions in the Salesforce Classic Publisher section of the _global publisher layout_ |
| 2 | Edit |
| 3 | Action group 3 isn’t supported for the Case object. |
| 4 | Custom buttons that are supported in the Salesforce mobile app, in the order defined on the page layout.\* |
| 5 | The remaining standard buttons that are supported in the Salesforce mobile app, in the order defined on the page layout. |
| 6 | Productivity actions aren’t supported for this object. |

Contact Object  
| Action Group | Predefined Actions |
| --- | --- |
| 1 | 1\. Call, 2. Send Email, 3. New Task, 4. New Event |
| 2 | Edit |
| 3 | Remaining quick actions from the Quick Actions in the Salesforce Classic Publisher section of the Contact page layout. If that section isn’t customized, the remaining quick actions are inherited from the Quick Actions in the Salesforce Classic Publisher section of the _global publisher layout_. |
| 4 | Custom buttons that are supported in the Salesforce mobile app, in the order defined on the page layout.\* |
| 5 | Remaining standard buttons that are supported in the Salesforce mobile app, in the order defined on the page layout. |
| 6 | Send Text |

Custom Objects  
| Action Group | Predefined Actions |
| --- | --- |
| 1 | The first four actions in the order defined on the page layout. If the Quick Actions in the Salesforce Classic Publisher section of the page layout isn’t customized, then the first four actions in the order defined on the _global publisher layout_. |
| 2 | Edit |
| 3 | The remaining quick actions from the Quick Actions in the Salesforce Classic Publisher section of the page layout. If that section isn’t customized, remaining quick actions are inherited from the Quick Actions in the Salesforce Classic Publisher section of the _global publisher layout_. |
| 4 | Custom buttons that are supported in the Salesforce mobile app, in the order defined on the page layout.\* |
| 5 | Remaining standard buttons that are supported in the Salesforce mobile app, in the order defined on the page layout. |
| 6 | Action group 6 isn’t supported for custom objects. |

Event Object  
| Action Group | Predefined Actions |
| --- | --- |
| 1 | Quick actions in the order defined on the layout. Standard Chatter actions aren’t supported. |
| 2 | Edit, Delete |
| 3–6 | Action groups 3–6 aren’t supported for the Event object. |

Feed Object  
| Action Group | Predefined Actions |
| --- | --- |
| 1 | Quick actions in the order defined on the global publisher layout |
| 2–6 | Action groups 2–6 aren’t supported for the Feed object. |

Group Object  
| Action Group | Predefined Actions |
| --- | --- |
| 1 | Actions from the Quick Actions in the Salesforce Classic Publisher section of the Group page layout. If that section isn’t customized, quick actions are inherited from the Quick Actions in the Salesforce Classic Publisher section of the _global publisher layout_. |
| 2–4 | Action groups 2–4 aren’t supported for the Group object. |
| 5 | The remaining standard buttons that are supported in the Salesforce mobile app, in the order defined on the page layout. |
| 6 | Action group 6 isn’t supported for the Group object. |

Lead Object  
| Action Group | Predefined Actions |
| --- | --- |
| 1 | 1\. Log a Call, 2. New Task, 3. Convert (if enabled), 4. Post |
| 2 | Edit |
| 3 | The remaining quick actions from the Quick Actions in the Salesforce Classic Publisher section of the Lead page layout. If that section isn’t customized, the remaining quick actions are inherited from the Quick Actions in the Salesforce Classic Publisher section of the _global publisher layout_. |
| 4 | Custom buttons that are supported in the Salesforce mobile app, in the order defined on the Lead page layout.\* |
| 5 | The remaining standard buttons that are supported in the Salesforce mobile app, in the order defined on the Lead page layout. |
| 6 | In order: Call, Send Text, Send Email |

“App Page” Lightning Page  
| Action Group | Predefined Actions |
| --- | --- |
| 1 | Global actions in the order defined in the Lightning page. |
| 2–6 | Action groups 2–6 aren’t supported for “App Page” Lightning pages. |

List View  
| Action Group | Predefined Actions |
| --- | --- |
| 1 | New |
| 2–6 | Action groups 2–6 aren’t supported for list views. |

Object Home Page (Tablet Only)  
| Action Group | Predefined Actions |
| --- | --- |
| 1 | 1\. New, 2. Sort |
| 2–6 | Action groups 2–6 aren’t supported for object home pages. |

Opportunity Object  
| Action Group | Predefined Actions |
| --- | --- |
| 1 | 1\. Log a Call, 2. New Task, 3. New Event, 4. Post |
| 2 | Edit |
| 3 | The remaining quick actions from the Quick Actions in the Salesforce Classic Publisher section of the Opportunity page layout. If that section isn’t customized, the remaining quick actions are inherited from the Quick Actions in the Salesforce Classic Publisher section of the _global publisher layout_. |
| 4 | Custom buttons that are supported in the Salesforce mobile app, in the order defined on the Opportunity page layout.\* |
| 5 | The remaining standard buttons that are supported in the Salesforce mobile app, in the order defined on the Opportunity page layout. |
| 6 | Action group 6 isn’t supported for the Opportunity object. |

Person Object  
| Action Group | Predefined Actions |
| --- | --- |
| 1 | 1\. Call, 2. Send Email, 3. Post |
| 2 | Action group 2 isn’t supported for the Person object. |
| 3 | The remaining actions in the order defined on the global publisher layout |
| 4–6 | Action groups 4–6 aren’t supported for the Person object. |

Person Account Object  
| Action Group | Predefined Actions |
| --- | --- |
| 1 | 1\. Call, 2. Send Email, 3. New Task, 4. New Event |
| 2 | Edit |
| 3 | The remaining quick actions from the Quick Actions in the Salesforce Classic Publisher section of the Person Account page layout. If that section isn’t customized, the remaining quick actions are inherited from the Quick Actions in the Salesforce Classic Publisher section of the _global publisher layout_. |
| 4 | Custom buttons that are supported in the Salesforce mobile app, in the order defined on the Person Account page layout.\* |
| 5 | The remaining standard buttons that are supported in the Salesforce mobile app, in the order defined on the page layout. |
| 6 | Read News, Send Text, View Website |

Related List (for Standard Objects)  
| Action Group | Predefined Actions |
| --- | --- |
| 1 | New |
| 2–6 | Action groups 2–6 aren’t supported for related lists. |

Salesforce Today—Main Page  
| Action Group | Predefined Actions |
| --- | --- |
| 1 | Quick actions in the order defined on the global publisher layout |
| 2–6 | Action groups 2–6 aren’t supported for the Salesforce Today main page. |

Salesforce Today—Mobile Calendar Event  
| Action Group | Predefined Actions |
| --- | --- |
| 1 | 1\. Quick Message, 2. Join Conference Call, 3. Map |
| 2 | Action group 2 isn’t supported for Salesforce Today mobile calendar events. |
| 3 | The remaining quick actions from the Quick Actions in the Salesforce Classic Publisher section of the Event page layout. If that section isn’t customized, the remaining quick actions are inherited from the Quick Actions in the Salesforce Classic Publisher section of the _global publisher layout_. |
| 4–6 | Action groups 4–6 aren’t supported for Salesforce Today mobile calendar events. |

Task Object  
| Action Group | Predefined Actions |
| --- | --- |
| 1 | 1\. Edit Comments, 2. Change Date, 3. Change Status, 4. Change Priority |
| 2 | Edit |
| 3 | The remaining quick actions from the Quick Actions in the Salesforce Classic Publisher section of the Task page layout. If that section isn’t customized, the remaining quick actions are inherited from the Quick Actions in the Salesforce Classic Publisher section of the _global publisher layout_. Standard Chatter actions aren’t supported. |
| 4 | Custom buttons that are supported in the Salesforce mobile app, in the order defined on the Task page layout.\* |
| 5 | The remaining standard buttons that are supported in the Salesforce mobile app, in the order defined on the Task page layout. |
| 6 | Action group 6 isn’t supported for the Task object. |

\* Custom buttons that are added to the Button section of a page layout and that define the content source as URL or Visualforce are supported in the Salesforce mobile app. Remember that Visualforce pages must be enabled for use in the Salesforce mobile app. Custom links, custom buttons that are added to list views, and custom buttons that define the content source as OnClick JavaScript aren’t available in the Salesforce mobile app.

#### See Also

- [How Actions Are Ordered in the Salesforce Mobile App Action Bar](https://help.salesforce.com/s/articleView?id=platform.actionbar_how_actions_are_ordered_customization.htm&release=264.0.0&type=5 "The Salesforce Mobile and Lightning Experience Actions section of a page layout and global publisher layout drives which actions appear in the Salesforce mobile app action bar. You can also customize the order of quick actions, productivity actions, and standard and custom buttons that are available as actions.")
- [Salesforce Mobile App Action Bar](https://help.salesforce.com/s/articleView?id=platform.actionbar_overview.htm&release=264.0.0&type=5 "The productivity actions, standard and custom record buttons, and quick actions appear in the action bar and the action menu.")
- [Considerations for Actions in the Salesforce Mobile App](https://help.salesforce.com/s/articleView?id=platform.actionbar_considerations.htm&release=264.0.0&type=5 "Keep these considerations in mind when you configure actions for use in the Salesforce mobile app.")