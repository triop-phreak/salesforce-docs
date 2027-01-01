---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 685f434f2fac5deef7b8b5e89c0b57e8d1da16361ec5296acc7cf56809a3d0a1
title: Tracking Data Preprocessor (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_tracking_data_preprocessor.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_tracking_data_preprocessor.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 91a4d0696819003c3c47b240ceba3dbac61a3db1bdc1fcdedd520efb7874ef4c
description: For the managed package runtime, before the tracking service executes its own logic, it calls any interface implementations named TrackOmniScript or TrackCard, enabling you to preprocess tracking data. For example, this implementation uses the customer ID submitted by an Omniscript to add customer detail to the event data.
products:
  - Omnistudio
release: "264"
---
# Tracking Data Preprocessor (Managed Package)

For the managed package runtime, before the tracking service executes its own logic, it calls any interface implementations named TrackOmniScript or TrackCard, enabling you to preprocess tracking data. For example, this implementation uses the customer ID submitted by an Omniscript to add customer detail to the event data.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

```
global class VlocityDemoTrackOmniscript implements vlocity_cmt.VlocityOpenInterface {
    global Boolean invokeMethod( String methodName, Map<String,Object> inputMap, Map<String,Object> outMap, Map<String,Object> options ) {
        Boolean success = true;
        string errors = 'OK';
        try {
            if( methodName == 'processTracking' ){
                processTrackingEvent( (List<Map<String, Object>>)inputMap.get('trackingDataList'), outMap );
            }
        } catch ( Exception e ) {
            errors = e.getMessage();
            success = false;
            System.debug( '##### errors: ' + errors );
        }
        return true;
    }
    /**
    * Process the tracking events
    */
    void processTrackingEvent( List<Map<String, Object>> trackingDataList, Map<String, Object> outMap ){
        // Get the current users Id from the input JSON...
        Id userId = (Id)trackingDataList[0].get('UserId');
        // Get the users details to add to the tracking data...
        User currentUser = [SELECT Id, FirstName, LastName, Profile.Name, UserRole.Name FROM User WHERE Id = :userId];
        // Iterate through the tracking entries and add the User's details...
        for ( Map<String, Object> trackingEvent : trackingDataList ){
            trackingEvent.put( 'UserFirstName', currentUser.FirstName );
            trackingEvent.put( 'UserLastName', currentUser.LastName );
            trackingEvent.put( 'UserProfile', currentUser.Profile.Name );
            trackingEvent.put( 'UserRole', currentUser.UserRole.Name );
        }
        outMap.put( 'trackingDataList', trackingDataList );
    }
}
```