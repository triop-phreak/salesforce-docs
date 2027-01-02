---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 87eff62900d1ec88790a33d1126d16b1dcd18b78122fa33204f21db2d7348f2b
title: Change the Windows Client Service
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/to_bridge_site_settings_win.md
canonical_url: https://help.tableau.com/current/online/en-us/to_bridge_site_settings_win.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 06d30feaf0144d54c87adcb22ae9072bfa013450fd14310bc657192a5359b7cc
description: Configure the Tableau Bridge Windows client to run as a service.
products:
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Change the Windows Client Service

In order for a client to be included in a pool, the client should run as a Windows service (Service mode). By default, a client is set to run as a Windows service so that it can load balance live queries and refreshes in the background without requiring a dedicated user to be logged in to the machine. For a client to run as a Windows service, the Windows user account that runs the client must be a member of the local Administrator group on the machine.

**Note:** If you're a data source owner and managing the client yourself, your client will not be included in the pool. However, if you want the Bridge (legacy) schedule to run in the background even when you're not logged on to your machine, your client must be running as a Windows service (Service mode).

1. Open the Windows system tray and click the Bridge icon to open the client.
2. From the Mode drop-down menu, select Service. A sign-in windows displays.
    
    ![Run Tableau Bridge continuously as a Windows service.](/tableau/current/en-us/online/en-us/Img/to_sync_run_as_service.png)
3. Enter your local admin credentials.
    
    In your list of Windows services, Bridge appears as Tableau Bridge service. You can see this in the Windows Services console or on the Services tab in the Task Manager.

### Restarting the Windows Client

The way you restart the client depends on whether the client is running in Application or Service mode.

- For Application mode: from the client menu, select Exit.
- For Service mode: from the Mode drop-down menu, select Application; from the client menu, select Exit. In the dialog box, select the Exit client and stop activities check box and click Close.
- ![A dialog box with a warning that closing the Tableau Bridge client will halt live query and scheduled refresh operations.](/tableau/current/en-us/online/en-us/Img/bridge_exit_service.png)

### Unlinking the Windows Client

Right-click the Bridge icon in the Windows System tray and select Unlink.

![A menu shows options for Help, Unlink, and Exit.](/tableau/current/en-us/online/en-us/Img/to_sync_unlink.png)

For more information about the Unlink option, see [Stop Keeping Data Fresh Through Bridge](https://help.tableau.com/current/online/en-us/to_sync_signout_unlink.htm#unlink-effects).

### Stop running Bridge as a Windows service

To stop the client from running as a service, change its mode.

1. Open the Windows system tray and click the Bridge icon to open the client.
2. From the Mode drop-down menu, select Application.
    
    ![Run Tableau Bridge as an application instead of a service.](/tableau/current/en-us/online/en-us/Img/to_sync_revert_to_application.png)

When the client is running in Application mode, live queries and scheduled refreshes can only run when the user is logged in to the Windows user account on the machine where the client is running from.

### Switch the site a Client is associated with

When you want to use a client to keep content published to a different Tableau Cloud site fresh, you can unlink the existing client and authenticate to the new site from the client.

1. Open the Windows system tray and click the Bridge icon to open the client.
2. From the drop-down menu, select Unlink.
    
    ![Unlink to remove all data information and stop sending refreshes to Tableau Cloud](/tableau/current/en-us/online/en-us/Img/to_sync_unlink.png)  
    
    Unlink removes the list of data sources that use Bridge (legacy) schedules, schedules, and connection information from the client.
3. Open the Windows system tray and click the Bridge icon to open the client.
4. When prompted, sign in to the new site with your site admin credentials.
5. Do one or both of the following to configure the client:
    
    - If this client refreshes data sources associated with a specific client, ask data source owners to reconfigure their data sources and refresh schedules.
    - If you want this client to facilitate live connections or extract connections that use Online schedules, ensure that the new client is part of the pool. For more information, see [Configure Pools](https://help.tableau.com/current/online/en-us/to_enable_bridge_live_connections.htm)

When you unlink a client, you might also need to remove the Bridge (legacy) schedules for the data sources that the client was refreshing. The other data sources continue to have data freshness tasks performed by other registered clients in the pool.

For more information, see [Stop Keeping Data Fresh Through Bridge](https://help.tableau.com/current/online/en-us/to_sync_signout_unlink.htm#unlink-effects).