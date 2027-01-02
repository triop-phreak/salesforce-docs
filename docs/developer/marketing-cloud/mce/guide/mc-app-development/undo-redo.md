---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eba7ccde449193a2f2ac6b79fef06d3a4a75017fcc73f4b850a286435ef61721
title: Support Undo and Redo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-app-development/undo-redo.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/undo-redo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 99429d999013ed0352e4e94476705373ef8136659165407200870301d430c62e
products:
  - Marketing Cloud Engagement
---
# Support Undo and Redo

Build your custom activities and entry sources to support Journey Builder’s undo/redo feature.

Users can undo or redo up to 50 actions they perform on the Journey Builder canvas, including canvas actions and journey settings. When users undo or redo a change, this modifies the journey payload. Update or build your solutions with the understanding that users may undo or redo the activity's configuration.

## Writing to Your Data System

The most important implication of the undo/redo feature concerns custom entry sources and activities that have write access to an external data system. Your architecture should explicitly support or guard against Journey Builder’s capability to modify data values. If your custom activities or entry sources write to an external data source, update your solution to explicitly take into account the changes to the journey configuration that occur due to undo/redo. If this action is not allowed, present users with meaningful error messages within the custom configuration screen and at validation time.

## History Objects

The undo/redo feature is enabled by actions committed against the journey model at design time. Configuration is recorded each time a user completes an action on the canvas.

All journey changes by users create history objects. These objects represent snapshots of the entire journey after each change, but they contain only the data stored within Journey Builder. Your solution must tolerate reverts to journey configuration. If it does not, users may encounter errors because configurations are out of sync.

## User Action Intent Messages

This feature includes a messaging system used to tag the intent of the `ixn` model sets, so when users hover over one of the history buttons, they see a description of what the undo or redo action changes. Activity configuration is currently tracked based on completion of the configuration model. You don’t need to make any changes to support this functionality at this time.

## Related Items

- [Undo or Redo a Canvas Action](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_undo_canvas_action.htm)
