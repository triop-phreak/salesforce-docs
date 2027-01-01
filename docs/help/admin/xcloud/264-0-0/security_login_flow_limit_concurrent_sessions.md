---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b15bf13f9b7bbeea2088f3291b1abce25b2ba4cdd0622eb0713e84d006affc6
title: Limit the Number of Concurrent Sessions with Login Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_login_flow_limit_concurrent_sessions.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_login_flow_limit_concurrent_sessions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a824b2494de3cfa54064801f46ea49e9ce91182547cf4c863d9319941a1848a4
description: You can use a login flow to restrict the number of simultaneous Salesforce sessions per user.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Limit the Number of Concurrent Sessions with Login Flows

You can use a login flow to restrict the number of simultaneous Salesforce sessions per user.

## Install the Concurrent-Sessions Package

The concurrent-sessions unmanaged package includes the elements and sources of a login flow solution. The package includes a plug-in that retrieves the number of concurrent sessions for a user. If the pending login exceeds the concurrent session limit, the flow blocks it.

You can customize the package, for example, by changing the session limit. By default, the package uses a session limit of 1.

1. To install the concurrent-sessions package, go to [https://login.salesforce.com/packaging/installPackage.apexp?p0=04to0000000WR73](https://login.salesforce.com/packaging/installPackage.apexp?p0=04to0000000WR73).
2. After you install the package, you can connect the login flow to user profiles. Assign the flow to profiles for which you want to limit concurrent sessions.

## Creating the Package Components

Let’s take a closer look at the components in the concurrent-sessions package. If the package didn’t exist, here’s how you can create the plug-in and the login flow.

SessionPlugin is an Apex class that retrieves the number of concurrent sessions. The class queries the AuthSession table and sums the number of sessions, excluding temporary sessions.

1. From Setup, in the Quick Find box, enter Apex Classes, and then select **Apex Classes**.
2. To create a class, click **New**.
3. Copy and paste this code as the Apex class content.
    
    ```
    global class SessionPlugin implements Process.Plugin
    {    
       global Process.PluginDescribeResult describe()
       {
          Process.PluginDescribeResult result = new Process.PluginDescribeResult();
          result.description='This plug-in returns the no of concurrent sessions for the current user';
          result.tag='Identity';
           
          result.inputParameters = new List<Process.PluginDescribeResult.InputParameter> {
          };
           
          result.outputParameters = new List<Process.PluginDescribeResult.OutputParameter> {
               new Process.PluginDescribeResult.OutputParameter('CONCURRENT_NO',
                   Process.PluginDescribeResult.ParameterType.INTEGER)
          };
           
           return result;
       }
       
       global Process.PluginResult invoke(Process.PluginRequest request)
       {   
           Map<String, Object> result = new Map<String, Object>();
           List<AuthSession> sessions;
           Integer no = 0;
           
           String userid   = UserInfo.getUserId();  
           
           sessions = [Select Id, ParentId, SessionType from AuthSession where UsersId=:userid];
           for (AuthSession s : sessions)
           {
               // Count only parent and non-temp and non-internal sessions
               if(s.ParentId == null && s.SessionType != 'TempUIFrontdoor' && s.SessionType != 'InternalServiceCall' )
               {
                       no++;
               }
           }
           
           result.put('CONCURRENT_NO', no);
              
           return new Process.PluginResult(result);
       }
    }
    ```

## Creating the Login Flow

The package’s login flow includes these elements.

- SessionPlugin—The Apex plug-in that queries the number of concurrent sessions.
- Decision—Verifies whether the number of concurrent sessions exceeds the limit. The outcome determines whether the login is blocked or allowed.
- Block Screen—If the login exceeds the limit, the flow displays the block screen element.
- Assignment—If the login exceeds the limit, this element assigns the LoginFlow\_ForceLogout variable to `true` and prevents the login.
- Dummy Screen—This element is a placeholder. A flow requires a UI element to follow an output variable.

1. From Setup, in the Quick Find box, Flows select **Flows**, and then click **New Flow**.
2. Select **Screen Flow**, and click **Create**.
3. From the toolbox, on the Manager tab, click **New Resource**. Create a LoginFlow\_ForceLogout output boolean variable. When set to `true`, this variable blocks the login attempt.
    
    ![create a LoginFlow\_ForceLogout output variable](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/identity/images/concurrent_sessions_var_forcelogout.png)
4. Create a numeric variable to store the allowed number of concurrent sessions for the user.
    
    ![Create a numeric variable to store the number of concurrent sessions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/identity/images/concurrent_sessions_var_no.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/images/icon_note.png)
    
    Note If the concurrent user limit is 1, and you end a user’s session or the session times out, then instruct the user to wait a few minutes before attempting to log in again. The system needs time to periodically clear obsolete session records from memory.
5. From the toolbox, open the Elements tab. Drag an Apex Action (Legacy) element onto the canvas, and select the SessionPlugin legacy Apex action. Store the action’s CONCURRENT\_NO parameter in the session\_no flow variable.
    
    ![Store the outputs of the SessionPlugin legacy Apex action in the flow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/identity/images/concurrent_sessions_apexaction.png)
6. Add a Decision element that has two outcomes. If the login exceeds the limit, the outcome is Block, which is the default. Otherwise, the outcome is Allow.
    
    ![Create a decision element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/identity/images/concurrent_sessions_decision.png)
7. Add a Screen element that tells the user that they exceeded the allowed number of concurrent sessions.
    
    ![Create a block screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/identity/images/concurrent_sessions_block_screen.png)
8. Add an Assignment element that sets the LoginFlow\_ForceLogout output variable to `true`.
    
    ![Create an assignment element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/identity/images/concurrent_sessions_assignment.png)
9. Add a screen with no contents.
    
    ![Create a dummy screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/identity/images/concurrent_sessions_dummy_screen.png)
10. Connect the elements together. When you connect the decision to the first screen, choose the Block outcome.
    
    ![create a login flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/identity/images/concurrent_sessions_flow.png)
11. Save the flow.
12. Activate the flow.
13. [Connect the login flow to a user profile](https://help.salesforce.com/articleView?id=security_login_flow_associate.htm&language=en_US). Best practice is to create a dedicated test user with a test profile.
14. Log out, and then log in as the test user and test the flow.
    
    When you assign the profile to users, Salesforce redirects them at login through the flow. When a login attempt exceeds the limit, the user sees the block screen and can’t log in. Here’s an example of the block screen in Lightning Experience.
    
    ![how the block screen looks](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/identity/images/concurrent_sessions_blocked_user.png)