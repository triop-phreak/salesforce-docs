---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 68ce5abfa05dc7a8b000b3326266fbff7955994978b99e92f6bb0e05e14e6fbf
title: Debug Log Levels
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/code_setting_debug_log_levels.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.code_setting_debug_log_levels.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 32d2fc6a57ca6c865188ea64a912dcc5eb7a14560bc44c6b7e7d8f0f2fcec9a6
description: To specify the level of information that gets included in debug logs, set up trace flags and debug levels. The debug levels assigned to your trace flags control the type and amount of information that is logged for different events. After logging has occurred, inspect debug events in your debug logs.
products:
  - Salesforce Platform
release: "264"
---
# Debug Log Levels

To specify the level of information that gets included in debug logs, set up trace flags and debug levels. The debug levels assigned to your trace flags control the type and amount of information that is logged for different events. After logging has occurred, inspect debug events in your debug logs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic (<a href="https://help.salesforce.com/s/articleView?id=xcloud.overview_edition_lex_only.htm&amp;language=en_US" target="_blank">not available in all orgs</a>) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span id="code_setting_debug_log_levels__Apex_Code_editions_text"><a name="code_setting_debug_log_levels__Apex_Code_editions_text"></a><strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d39033e80">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e80 ">To use the Developer Console:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e80 ">API Enabled AND View All Data</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e80 ">To view, retain, and delete debug logs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e80 ">View All Data</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e80 ">To execute anonymous Apex: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e80 ">Author Apex</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e80 ">To use code search and run SOQL or SOSL on the query tab:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e80 ">API Enabled</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e80 ">To save changes to Apex classes and triggers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e80 ">Author Apex</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e80 ">To save changes to Visualforce pages and components:&nbsp;&nbsp;&nbsp;&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e80 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e80 ">To save changes to Lightning resources:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e80 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

## Debug Log Types

A trace flag triggers an Apex debug log. The trace flag includes a log type, a debug level for each debug log category, a start time, and an end time. The log types are:

- `DEVELOPER_LOG`—A trace flag to log your activities in the Developer Console.
- `USER_DEBUG`—A trace flag to log an individual user’s activities.
- `CLASS_TRACING`—A trace flag to override the logging levels of Apex classes and triggers. It cannot generate logs on its own. Logging occurs only if either the `USER_DEBUG` or the `DEVELOPER_LOG` trace flag is also active for the user running the code.

## Debug Log Categories

Each debug level profile includes a debug log level for each of the following log categories. The amount of information logged for each category depends on the log level.

 
| Log Category | Description |
| --- | --- |
| Database | Includes information about database activity, including every data manipulation language (DML) statement or inline SOQL or SOSL query. |
| Workflow | Includes information for workflow rules, flows, and processes, such as the rule name and the actions taken. |
| NBA | Includes information about Einstein Next Best Action activity, including strategy execution details from Strategy Builder. |
| Validation | Includes information about validation rules, such as the name of the rule and whether the rule evaluated `true` or `false`. |
| Callout | Includes the request-response XML that the server is sending and receiving from an external web service. Useful when debugging issues related to using Lightning Platform web service API calls or troubleshooting user access to external objects via Salesforce Connect. |
| Apex Code | Includes information about the Apex code. Can include information such as log messages generated by DML statements, inline SOQL or SOSL queries, the start and completion of any triggers, and the start and completion of any test method. |
| Apex Profiling | Includes cumulative profiling information, such as the limits for your namespace and the number of emails sent. |
| Visualforce | Includes information about Visualforce events, including serialization and deserialization of the view state or the evaluation of a formula field in a Visualforce page. |
| System | Includes information about calls to all system methods such as the `System.debug` method. |

## Debug Log Levels

Each debug level profile includes one of the following log levels for each log category. The levels are listed from lowest to highest. Specific events are logged based on the combination of category and levels. Most events start being logged at the INFO level. The level is cumulative, that is, if you select FINE, the log also includes all events logged at the DEBUG, INFO, WARN, and ERROR levels.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/images/icon_note.png)

Note Not all levels are available for all categories. Only the levels that correspond to one or more events are available.

- `NONE`—No logging.
    
    ```java
    system.logginglevel, none
    ```
- `ERROR`—Error and exception logging.
    
    ```java
    system.logginglevel, error
    ```
- `WARN`—Warning logging.
    
    ```java
    system.logginglevel, warn
    ```
- `INFO`—Informational logging.
    
    ```java
    system.logginglevel, info
    ```
- `DEBUG`—User-specified logging.
    
    ```java
    system.logginglevel, debug
    ```
- `FINE`—High level of logging.
    
    ```java
    system.logginglevel, fine
    ```
- `FINER`—Higher level of logging than `FINE`.
    
    ```java
    system.logginglevel, finer
    ```
- `FINEST`—Highest level of logging.
    
    ```java
    system.logginglevel, finest
    ```

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/images/icon_important.png)

Important Before running a deployment, verify that the Apex Code log level isn’t set to FINEST. Otherwise, the deployment is likely to take longer than expected. If the Developer Console is open, the log levels in the Developer Console affect all logs, including logs created during a deployment.

## Debug Log Line Example

Here’s is an example of what is written to the debug log. The debug log line represents an event. Here, the event is `USER_DEBUG`. The format is timestamp | event identifier.

**Debug Log Line Example**

![Debug Log Line Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/extend_code/images/debug_log_line_user_debug.png)

- timestamp: Consists of the time when the event occurred and a value between parentheses. The time is in the user’s time zone and in the format HH:mm:ss.SSS. The value in parentheses represents the time elapsed in nanoseconds since the start of the request. The elapsed time value is excluded from logs reviewed in the Developer Console when you use the Execution Log view. However, you can see the elapsed time when you use the Raw Log view. To open the Raw Log view, from the Developer Console’s Logs tab, right-click the name of a log and select **Open Raw Log**.
- event identifier: Specifies the event that triggered the debug log entry (such as `SAVEPOINT_RESET` or `VALIDATION_RULE`).
    
    Also includes additional information logged with that event, such as the method name or the line and character number where the code was executed. If a line number can’t be located, `[EXTERNAL]` is logged instead. For example, `[EXTERNAL]` is logged for built-in Apex classes or code that’s in a managed package.
    
    For some events (`CODE_UNIT_STARTED`, `CODE_UNIT_FINISHED`, `VF_APEX_CALL_START`, `VF_APEX_CALL_END`, `CONSTRUCTOR_ENTRY`, and `CONSTRUCTOR_EXIT`), the end of the event identifier includes a pipe (`|`) followed by a typeRef for an Apex class or trigger.
    
    For a trigger, the typeRef begins with the SFDC trigger prefix `__sfdc_trigger/`. For example, `__sfdc_trigger/YourTriggerName` or `__sfdc_trigger/YourNamespace/YourTriggerName`.
    
    For a class, the typeRef uses the format `YourClass`, `YourClass$YourInnerClass,` or `YourNamespace/YourClass$YourInnerClass`.

In this example, the event identifier is made up of the following:

- Event name:
    
    ```
    USER_DEBUG
    ```
- Line number of the event in the code:
    
    ```
    [2]
    ```
- Logging level the `System.Debug` method was set to:
    
    ```
    DEBUG
    ```
- User-supplied string for the `System.Debug` method:
    
    ```
    Hello world!
    ```

This code snippet triggers the following example of a log line.

**Debug Log Line Code Snippet**

![Debug Log Line Code Snippet](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/extend_code/images/debug_log_code_snippet.png)

The following log line is recorded when the test reaches line 5 in the code.

```
15:51:01.071 (55856000)|DML_BEGIN|[5]|Op:Insert|Type:Invoice_Statement__c|Rows:1
```

In this example, the event identifier is made up of the following.

- Event name:
    
    ```
    DML_BEGIN
    ```
- Line number of the event in the code:
    
    ```
    [5]
    ```
- DML operation type—`Insert`:
    
    ```
    Op:Insert
    ```
- Object name:
    
    ```
    Type:Invoice_Statement__c
    ```
- Number of rows passed into the DML operation:
    
    ```
    Rows:1
    ```

## Log Event Types

The combination of log category and log level that specify which events get logged. Each event can log additional information, such as the line and character number where the event started, fields associated with the event, and duration of the event.

The following event types are logged. The table lists which fields or other information is logged with each event, and which combination of log level and category causes an event to be logged.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:38%">
          <col style="width:40.5%">
          <col style="width:10%">
          <col style="width:11.5%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39033e679">Event Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39033e682">Fields or Information Logged with Event</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39033e685">Category Logged</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39033e688">Level Logged</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>BULK_HEAP_ALLOCATE</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Number of bytes allocated</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Apex Code</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">FINEST</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>CALLOUT_REQUEST</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Line number and request headers</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Callout</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <p>
                <code>CALLOUT_REQUEST</code>
              </p>
              <p style="margin-bottom:0;">(External object access via cross-org and OData adapters for Salesforce
                Connect)</p>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">External endpoint and method</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Callout</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>CALLOUT_RESPONSE</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Line number and response body</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Callout</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <p>
                <code>CALLOUT_RESPONSE</code>
              </p>
              <p style="margin-bottom:0;">(External object access via cross-org and OData adapters for Salesforce
                Connect)</p>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Status and status code</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Callout</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>CODE_UNIT_FINISHED</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">
              <p>Line number, code unit name, such as <code>MyTrigger on Account trigger event
                  BeforeInsert for [new]</code>, and:</p>
              <ul>
                <li>For Apex methods, the namespace (if applicable), class name, and method name;
                  for example, <code>YourNamespace.YourClass.yourMethod()</code> or
                  <code>YourClass.yourMethod()</code>
                </li>

                <li>For Apex triggers, a typeRef; for example,
                  <code>__sfdc_trigger/YourNamespace.YourTrigger</code> or
                  <code>__sfdc_trigger/YourTrigger</code>
                </li>

              </ul>
            </td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Apex Code</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">ERROR and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>CODE_UNIT_STARTED</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">
              <p>Line number, code unit name, such as <code>MyTrigger on Account trigger event
                  BeforeInsert for [new]</code>, and:</p>
              <ul>
                <li>For Apex methods, the namespace (if applicable), class name, and method name;
                  for example, <code>YourNamespace.YourClass.yourMethod()</code> or
                  <code>YourClass.yourMethod()</code>
                </li>

                <li>For Apex triggers, a typeRef; for example,
                  <code>__sfdc_trigger/YourTrigger</code>
                </li>

              </ul>
            </td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Apex Code</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">ERROR and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>CONSTRUCTOR_ENTRY</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Line number, Apex class ID, the string <code>&lt;init&gt;()</code> with the
              types of parameters (if any) between the parentheses, and a typeRef; for example,
              <code>YourClass</code> or <code>YourClass.YourInnerClass</code>
            </td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Apex Code</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">FINE and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>CONSTRUCTOR_EXIT</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Line number, the string <code>&lt;init&gt;()</code> with the types of
              parameters (if any) between the parentheses, and a typeRef; for example,
              <code>YourClass</code> or <code>YourClass.YourInnerClass</code>
            </td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Apex Code</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">FINE and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>CUMULATIVE_LIMIT_USAGE</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">None</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Apex Profiling</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>CUMULATIVE_LIMIT_USAGE_END</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">None</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Apex Profiling</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>CUMULATIVE_PROFILING</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">None</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Apex Profiling</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">FINE and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>CUMULATIVE_PROFILING_BEGIN</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">None</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Apex Profiling</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">FINE and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>CUMULATIVE_PROFILING_END</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">None</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Apex Profiling</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">FINE and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 "><code>CURSOR_CREATE_BEGIN</code></td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">
              <p>Line number and SOQL query</p>
              <p style="margin-bottom:0;">This event occurs when you call <a href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_database.htm#apex_System_Database_getCursor" target="_blank"><code>Database.getCursor()</code></a> or
                <a href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_database.htm#apex_System_Database_getPaginationCursor" target="_blank"><code>Database.getPaginationCursor()</code></a>.
              </p>
            </td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">DB</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 "><code>CURSOR_CREATE_END</code></td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">
              <p>Line number, query ID, and number of rows in the result set</p>
              <p style="margin-bottom:0;">This event occurs when a cursor or pagination cursor is created.</p>
            </td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">DB</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 "><code>CURSOR_FETCH</code></td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">
              <p>Line number, query ID, cursor offset position, and number of rows
                fetched</p>
              <p style="margin-bottom:0;">This event occurs when you call <a href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Database_Cursor.htm#apex_Database_Cursor_fetch" target="_blank"><code>Cursor.fetch()</code></a>.</p>
            </td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">DB</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 "><code>CURSOR_FETCH_PAGE</code></td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">
              <p>Line number, query ID, cursor offset position, and number of rows on the
                current page</p>
              <p style="margin-bottom:0;">This event occurs when you call <a href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Database_PaginationCursor.htm#apex_Database_PaginationCursor_fetchPage" target="_blank"><code>PaginationCursor.fetchPage()</code></a>.</p>
            </td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">DB</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>DML_BEGIN</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Line number, operation (such as <code>Insert</code> or
              <code>Update</code>), record name or type, and number of rows passed into DML
              operation
            </td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">DB</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>DML_END</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Line number</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">DB</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>EMAIL_QUEUE</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Line number</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Apex Code</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>ENTERING_MANAGED_PKG</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Package namespace</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Apex Code</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">FINE and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>EVENT_SERVICE_PUB_BEGIN</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Event Type</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>EVENT_SERVICE_PUB_DETAIL</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Subscription IDs, ID of the user who published the event, and event message
              data</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">FINER and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>EVENT_SERVICE_PUB_END</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Event Type</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>EVENT_SERVICE_SUB_BEGIN</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Event type and action (subscribe or unsubscribe)</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>EVENT_SERVICE_SUB_DETAIL</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">ID of the subscription, ID of the subscription instance, reference data (such
              as process API name), ID of the user who activated or deactivated the subscription,
              and event message data</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">FINER and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>EVENT_SERVICE_SUB_END</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Event type and action (subscribe or unsubscribe)</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>EXCEPTION_THROWN</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Line number, exception type, and message</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Apex Code</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>EXECUTION_FINISHED</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">None</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Apex Code</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">ERROR and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>EXECUTION_STARTED</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">None</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Apex Code</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">ERROR and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>FATAL_ERROR</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Exception type, message, and stack trace</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Apex Code</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">ERROR and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>FLOW_ACTIONCALL_DETAIL</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Interview ID, element name, action type, action enum or ID, whether the action
              call succeeded, and error message</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">FINER and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>FLOW_ASSIGNMENT_DETAIL</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Interview ID, reference, operator, and value</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">FINER and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>FLOW_BULK_ELEMENT_BEGIN</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Interview ID and element type</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">FINE and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>FLOW_BULK_ELEMENT_DETAIL</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Interview ID, element type, element name, number of records</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">FINER and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>FLOW_BULK_ELEMENT_END</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Interview ID, element type, element name, number of records, and execution
              time</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">FINE and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>FLOW_BULK_ELEMENT_LIMIT_USAGE</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">
              <p>Incremented usage toward a limit for this bulk element. Each event displays the
                usage for one of the following limits:</p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>SOQL queries
SOQL query rows
SOSL queries
DML statements
DML rows
CPU time in ms
Heap size in bytes
Callouts
Email invocations
Future calls
Jobs in queue
Push notifications</code></pre>
            </td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">FINER and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>FLOW_BULK_ELEMENT_NOT_SUPPORTED</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Operation, element name, and entity name that doesn’t support bulk
              operations</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>FLOW_CREATE_INTERVIEW_BEGIN</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Organization ID, definition ID, and version ID</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>FLOW_CREATE_INTERVIEW_END</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Interview ID and flow name</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>FLOW_CREATE_INTERVIEW_ERROR</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Message, organization ID, definition ID, and version ID</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">ERROR and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>FLOW_ELEMENT_BEGIN</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Interview ID, element type, and element name</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">FINE and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>FLOW_ELEMENT_DEFERRED</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Element type and element name</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">FINE and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>FLOW_ELEMENT_END</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Interview ID, element type, and element name</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">FINE and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>FLOW_ELEMENT_ERROR</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Message, element type, and element name (flow runtime exception)</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">ERROR and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>FLOW_ELEMENT_ERROR</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Message, element type, and element name (spark not found)</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">ERROR and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>FLOW_ELEMENT_ERROR</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Message, element type, and element name (designer exception)</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">ERROR and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>FLOW_ELEMENT_ERROR</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Message, element type, and element name (designer limit exceeded)</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">ERROR and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>FLOW_ELEMENT_ERROR</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Message, element type, and element name (designer runtime exception)</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">ERROR and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>FLOW_ELEMENT_FAULT</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Message, element type, and element name (fault path taken)</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">WARNING and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>FLOW_ELEMENT_LIMIT_USAGE</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">
              <p>Incremented usage toward a limit for this element. Each event displays the
                usage for one of these limits. </p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>SOQL queries
SOQL query rows
SOSL queries
DML statements
DML rows
CPU time in ms
Heap size in bytes
Callouts
Email invocations
Future calls
Jobs in queue
Push notifications</code></pre>
            </td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">FINER and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>FLOW_INTERVIEW_FINISHED_LIMIT_USAGE</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">
              <p>Usage toward a limit when the interview finishes. Each event displays the usage
                for one of these limits.</p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>SOQL queries
SOQL query rows
SOSL queries
DML statements
DML rows
CPU time in ms
Heap size in bytes
Callouts
Email invocations
Future calls
Jobs in queue
Push notifications</code></pre>
            </td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">FINER and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>FLOW_INTERVIEW_PAUSED</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Interview ID, flow name, and why the user paused</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>FLOW_INTERVIEW_RESUMED</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Interview ID and flow name</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>FLOW_LOOP_DETAIL</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">
              <p>Interview ID, index, and value</p>
              <p style="margin-bottom:0;">The index is the position in the collection
                variable for the item that the loop is operating on.</p>
            </td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">FINER and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>FLOW_RULE_DETAIL</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Interview ID, rule name, and result</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">FINER and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>FLOW_START_INTERVIEW_BEGIN</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Interview ID and flow name</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>FLOW_START_INTERVIEW_END</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Interview ID and flow name</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>FLOW_START_INTERVIEWS_BEGIN</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Requests</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>FLOW_START_INTERVIEWS_END</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Requests</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>FLOW_START_INTERVIEWS_ERROR</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Message, interview ID, and flow name</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">ERROR and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>FLOW_START_INTERVIEW_LIMIT_USAGE</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">
              <p>Usage toward a limit at the interview’s start time. Each event displays the
                usage for one of the following limits:</p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>SOQL queries
SOQL query rows
SOSL queries
DML statements
DML rows
CPU time in ms
Heap size in bytes
Callouts
Email invocations
Future calls
Jobs in queue
Push notifications</code></pre>
            </td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">FINER and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>FLOW_START_SCHEDULED_RECORDS</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Message and number of records that the flow runs for</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>FLOW_SUBFLOW_DETAIL</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Interview ID, name, definition ID, and version ID</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">FINER and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>FLOW_VALUE_ASSIGNMENT</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Interview ID, key, and value</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">FINER and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>FLOW_WAIT_EVENT_RESUMING_DETAIL</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Interview ID, element name, event name, and event type</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">FINER and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>FLOW_WAIT_EVENT_WAITING_DETAIL</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Interview ID, element name, event name, event type, and whether conditions were
              met</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">FINER and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>FLOW_WAIT_RESUMING_DETAIL</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Interview ID, element name, and persisted interview ID</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">FINER and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>FLOW_WAIT_WAITING_DETAIL</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Interview ID, element name, number of events that the element is waiting for,
              and persisted interview ID</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">FINER and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>HEAP_ALLOCATE</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Line number and number of bytes</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Apex Code</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">FINER and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>HEAP_DEALLOCATE</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Line number and number of bytes deallocated</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Apex Code</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">FINER and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>IDEAS_QUERY_EXECUTE</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Line number</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">DB</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">FINEST</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>LIMIT_USAGE_FOR_NS</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">
              <p>Namespace and the following
                limits:</p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-java">Number of SOQL queries

Number of query rows

Number of SOSL queries

Number of DML statements

Number of DML rows

Number of code statements

Maximum heap size

Number of callouts

Number of Email Invocations

Number of fields describes

Number of record type describes

Number of child relationships

 describes

Number of picklist describes

Number of future calls

Number of find similar calls

Number of System.runAs() 

invocations</code></pre>
            </td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Apex Profiling</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">FINEST</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>METHOD_ENTRY</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Line number, the Lightning Platform ID of the class, and method signature (with
              namespace, if applicable)</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Apex Code</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">FINE and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>METHOD_EXIT</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">
              <p>Line number, the Lightning Platform ID of the class, and method signature (with
                namespace, if applicable)</p>
              <p style="margin-bottom:0;">For constructors, the following information is logged:
                line number and class name.</p>
            </td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Apex Code</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">FINE and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>NAMED_CREDENTIAL_REQUEST</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">
              <p>Named Credential Id, Named Credential Name, Endpoint, Method, External
                Credential Type, Http Header Authorization, Request Size bytes, and Retry on
                401.</p>
              <p style="margin-bottom:0;">If using an outbound network connection, these additional fields are also
                logged: Outbound Network Connection Id, Outbound Network Connection Name, Outbound
                Network Connection Status, Host Type, Host Region, and Private Connect Outbound
                Hourly Data Usage Percent.</p>
            </td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Callout</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>NAMED_CREDENTIAL_RESPONSE</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Truncated section of the response body that’s returned from the NamedCredential
              callout.</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Callout</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>NAMED_CREDENTIAL_RESPONSE_DETAIL</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">
              <p>Named Credential Id, Named Credential Name, Status Code, Response Size bytes,
                Overall Callout Time ms, and Connect Time ms.</p>
              <p style="margin-bottom:0;">If using an outbound network
                connection, these additional fields are also logged: Outbound Network Connection
                Id, Outbound Network Connection Name, and Private Connect Outbound Hourly Data
                Usage Percent.</p>
            </td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Callout</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">FINER and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>NBA_NODE_BEGIN</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Element name, element type</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">NBA</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">FINE and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>NBA_NODE_DETAIL</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Element name, element type, message</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">NBA</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">FINE and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>NBA_NODE_END</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Element name, element type, message</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">NBA</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">FINE and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>NBA_NODE_ERROR</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Element name, element type, error message</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">NBA</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">ERROR and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>NBA_OFFER_INVALID</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Name, ID, reason</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">NBA</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">FINE and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>NBA_STRATEGY_BEGIN</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Strategy name</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">NBA</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">FINE and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>NBA_STRATEGY_END</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Strategy name, count of outputs</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">NBA</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">FINE and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>NBA_STRATEGY_ERROR</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Strategy name, error message</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">NBA</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">ERROR and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>POP_TRACE_FLAGS</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Line number, the Lightning Platform ID of the class or trigger that has its log
              levels set and that is going into scope, the name of this class or trigger, and the
              log level settings that are in effect after leaving this scope</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">System</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>PUSH_NOTIFICATION_INVALID_APP</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">
              <p>App namespace, app name</p>
              <p style="margin-bottom:0;">This event occurs when Apex code is trying to send a
                notification to an app that doesn't exist in the org, or isn’t
                push-enabled.</p>
            </td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Apex Code</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">ERROR</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>PUSH_NOTIFICATION_INVALID_CERTIFICATE</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">
              <p>App namespace, app name</p>
              <p style="margin-bottom:0;">This event indicates that the certificate is invalid.
                For example, it’s expired.</p>
            </td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Apex Code</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">ERROR</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>PUSH_NOTIFICATION_INVALID_NOTIFICATION</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">
              <p>App namespace, app name, service type (Apple or Android GCM), user ID, device,
                payload (substring), payload length.</p>
              <p style="margin-bottom:0;">This event occurs when a notification payload
                is too long.</p>
            </td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Apex Code</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">ERROR</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>PUSH_NOTIFICATION_NO_DEVICES</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">
              <p>App namespace, app name</p>
              <p style="margin-bottom:0;">This event occurs when none of the users we’re trying
                to send notifications to have devices registered.</p>
            </td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Apex Code</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">DEBUG</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>PUSH_NOTIFICATION_NOT_ENABLED</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">
              <p style="margin-bottom:0;">This event occurs when push notifications aren’t enabled in your org.</p>
            </td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Apex Code</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>PUSH_NOTIFICATION_SENT</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">
              <p>App namespace, app name, service type (Apple or Android GCM), user ID, device,
                payload (substring)</p>
              <p style="margin-bottom:0;">This event records that a notification was accepted for
                sending. We don’t guarantee delivery of the notification.</p>
            </td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Apex Code</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">DEBUG</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>PUSH_TRACE_FLAGS</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Line number, the Salesforce ID of the class or trigger that has its log levels
              set and that is going out of scope, the name of this class or trigger, and the log
              level settings that are in effect after entering this scope</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">System</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>QUERY_MORE_BEGIN</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Line number</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">DB</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>QUERY_MORE_END</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Line number</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">DB</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>QUERY_MORE_ITERATIONS</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Line number and the number of <code>queryMore</code> iterations</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">DB</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>SAVEPOINT_ROLLBACK</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Line number and Savepoint name</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">DB</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>SAVEPOINT_SET</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Line number and Savepoint name</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">DB</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>SLA_END</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Number of cases, load time, processing time, number of case milestones to
              insert, update, or delete, and new trigger</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>SLA_EVAL_MILESTONE</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Milestone ID</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>SLA_NULL_START_DATE</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">None</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>SLA_PROCESS_CASE</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Case ID</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>SOQL_EXECUTE_BEGIN</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Line number, number of aggregations, and query source</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">DB</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>SOQL_EXECUTE_END</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Line number, number of rows, and duration in milliseconds</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">DB</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>SOQL_EXECUTE_EXPLAIN</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Query Plan details for the executed SOQL query. To get feedback on query
              performance, see <a href="https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/dome_query_explain.htm" target="_blank">Get Feedback on Query Performance</a>.</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">DB</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">FINEST</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>SOSL_EXECUTE_BEGIN</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Line number and query source</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">DB</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>SOSL_EXECUTE_END</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Line number, number of rows, and duration in milliseconds</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">DB</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>STACK_FRAME_VARIABLE_LIST</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">
              <p>Frame number and variable list of the form: <var>Variable number</var>
                | <var>Value</var>. For example:</p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>var1:50

var2:'Hello World'</code></pre>
            </td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Apex Profiling</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">FINE and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>STATEMENT_EXECUTE</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Line number</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Apex Code</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">FINER and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>STATIC_VARIABLE_LIST</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">
              <p>Variable list of the form: <var>Variable number</var> |
                <var>Value</var>. For example:
              </p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>var1:50

var2:'Hello World'</code></pre>
            </td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Apex Profiling</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">FINE and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>SYSTEM_CONSTRUCTOR_ENTRY</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Line number and the string <code>&lt;init&gt;()</code> with the types of
              parameters, if any, between the parentheses</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">System</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">FINE and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>SYSTEM_CONSTRUCTOR_EXIT</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Line number and the string <code>&lt;init&gt;()</code> with the types of
              parameters, if any, between the parentheses</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 "> System </td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 "> FINE and above </td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>SYSTEM_METHOD_ENTRY</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Line number and method signature</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">System</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 "> FINE and above </td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>SYSTEM_METHOD_EXIT</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Line number and method signature</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 "> System </td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 "> FINE and above </td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>SYSTEM_MODE_ENTER</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Mode name</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">System</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>SYSTEM_MODE_EXIT</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Mode name</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">System</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>TESTING_LIMITS</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">None</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Apex Profiling</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>TOTAL_EMAIL_RECIPIENTS_QUEUED</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Number of emails sent</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Apex Profiling</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">FINE and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>USER_DEBUG</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Line number, logging level, and user-supplied string</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Apex Code</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">DEBUG and above by default. If the user sets the log level for the
              <code>System.Debug</code> method, the event is logged at that level
              instead.
            </td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>USER_INFO</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Line number, user ID, username, user timezone, and user timezone in GMT</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Apex Code</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">ERROR and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>VALIDATION_ERROR</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Error message</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Validation</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>VALIDATION_FAIL</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">None</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Validation</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>VALIDATION_FORMULA</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Formula source and values</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Validation</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>VALIDATION_PASS</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">None</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Validation</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>VALIDATION_RULE</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Rule name</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Validation</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>VARIABLE_ASSIGNMENT</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Line number, variable name (including the variable’s namespace, if applicable),
              a string representation of the variable’s value, and the variable’s address</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Apex Code</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">FINEST</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>VARIABLE_SCOPE_BEGIN</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Line number, variable name (including the variable’s namespace, if applicable),
              type, a value that indicates whether the variable can be referenced, and a value
              that indicates whether the variable is static</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Apex Code</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">FINEST</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>VARIABLE_SCOPE_END</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">None</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Apex Code</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">FINEST</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>VF_APEX_CALL_START</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Element name, method name, return type, and the typeRef for the Visualforce
              controller (for example, <code>YourApexClass</code>)</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Apex Code</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>VF_APEX_CALL_END</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Element name, method name, return type, and the typeRef for the Visualforce
              controller (for example, <code>YourApexClass</code>)</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Apex Code</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>VF_DESERIALIZE_VIEWSTATE_BEGIN</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">View state ID</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Visualforce</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>VF_DESERIALIZE_VIEWSTATE_END</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">None</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Visualforce</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>VF_EVALUATE_FORMULA_BEGIN</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">View state ID and formula</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Visualforce</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">FINER and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>VF_EVALUATE_FORMULA_END</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">None</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Visualforce</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">FINER and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>VF_PAGE_MESSAGE</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Message text</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Apex Code</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>VF_SERIALIZE_VIEWSTATE_BEGIN</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">View state ID</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Visualforce</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>VF_SERIALIZE_VIEWSTATE_END</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">None</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Visualforce</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>WF_ACTION</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Action description</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>WF_ACTION_TASK</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Task subject, action ID, rule name, rule ID, owner, and due date</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>WF_ACTIONS_END</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Summary of actions performed</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>WF_APPROVAL</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Transition type, <code>EntityName: NameField Id</code>, and process node
              name</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>WF_APPROVAL_REMOVE</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">
              <code>EntityName: NameField Id</code>
            </td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>WF_APPROVAL_SUBMIT</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">
              <code>EntityName: NameField Id</code>
            </td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>WF_APPROVAL_SUBMITTER</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Submitter ID, submitter full name, and error message</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>WF_ASSIGN</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Owner and assignee template ID</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>WF_CRITERIA_BEGIN</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 "><code>EntityName: NameField Id</code>, rule name, rule ID, and (if the rule
              respects trigger types) trigger type and recursive count</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>WF_CRITERIA_END</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Boolean value indicating success (<code>true</code> or
              <code>false</code>)
            </td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>WF_EMAIL_ALERT</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Action ID, rule name, and rule ID</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>WF_EMAIL_SENT</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Email template ID, recipients, and CC emails</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>WF_ENQUEUE_ACTIONS</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Summary of actions enqueued</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>WF_ESCALATION_ACTION</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Case
              ID and escalation date</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>WF_ESCALATION_RULE</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">None</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>WF_EVAL_ENTRY_CRITERIA</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Process name, email template ID, and Boolean value indicating the result
              (<code>true</code> or <code>false</code>)</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>WF_FIELD_UPDATE</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 "><code>EntityName: NameField Id</code> and the object or field name</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>WF_FLOW_ACTION_BEGIN</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">ID of flow trigger</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>WF_FLOW_ACTION_DETAIL</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">ID of flow trigger, object type, and ID of record whose creation or update
              caused the workflow rule to fire, name and ID of workflow rule, and the names and
              values of flow variables</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">FINE and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>WF_FLOW_ACTION_END</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">ID of flow trigger</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>WF_FLOW_ACTION_ERROR</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">ID of flow trigger, ID of flow definition, ID of flow version, and flow error
              message</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">ERROR and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>WF_FLOW_ACTION_ERROR_DETAIL</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Detailed flow error message</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">ERROR and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>WF_FORMULA</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Formula source and values</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>WF_HARD_REJECT</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">None</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>WF_NEXT_APPROVER</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Owner, next owner type, and field</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>WF_NO_PROCESS_FOUND</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">None</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>WF_OUTBOUND_MSG</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 "><code>EntityName: NameField Id</code>, action ID, rule name, and rule
              ID</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>WF_PROCESS_FOUND</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Process definition ID and process label</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>WF_PROCESS_NODE</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Process name</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>WF_REASSIGN_RECORD</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 "><code>EntityName: NameField Id</code> and owner</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>WF_RESPONSE_NOTIFY</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Notifier name, notifier email, notifier template ID, and reply-to email</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>WF_RULE_ENTRY_ORDER</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Integer indicating order</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>WF_RULE_EVAL_BEGIN</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Rule type</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>WF_RULE_EVAL_END</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">None</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>WF_RULE_EVAL_VALUE</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Value</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>WF_RULE_FILTER</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Filter criteria</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>WF_RULE_INVOCATION</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">
              <code>EntityName: NameField Id</code>
            </td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>WF_RULE_NOT_EVALUATED</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">None</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>WF_SOFT_REJECT</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Process name</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>WF_SPOOL_ACTION_BEGIN</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Node type</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>WF_TIME_TRIGGER</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 "><code>EntityName: NameField Id</code>, time action, time action container,
              and evaluation Datetime</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <code>WF_TIME_TRIGGERS_BEGIN</code>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">None</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Workflow</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <p>
                <code>XDS_DETAIL</code>
              </p>
              <p style="margin-bottom:0;">(External object access via cross-org and OData adapters for Salesforce
                Connect)</p>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">For OData adapters, the POST body and the name and evaluated formula for custom
              HTTP headers</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Callout</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">FINER and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <p>
                <code>XDS_RESPONSE</code>
              </p>
              <p style="margin-bottom:0;">(External object access via cross-org and OData adapters for Salesforce
                Connect)</p>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">External data source, external object, request details, number of returned
              records, and system usage</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Callout</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">INFO and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <p>
                <code>XDS_RESPONSE_DETAIL</code>
              </p>
              <p style="margin-bottom:0;">(External object access via cross-org and OData adapters for Salesforce
                Connect)</p>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Truncated response from the external system, including returned records</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Callout</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">FINER and above</td>

          </tr>
          <tr class="">
            <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e679 ">
              <p>
                <code>XDS_RESPONSE_ERROR</code>
              </p>
              <p style="margin-bottom:0;">(External object access via cross-org and OData adapters for Salesforce
                Connect)</p>
            </td>

            <td data-label="Fields or Information Logged with Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e682 ">Error message</td>

            <td data-label="Category Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e685 ">Callout</td>

            <td data-label="Level Logged" class="slds-cell-wrap" style="vertical-align:top;" headers="d39033e688 ">ERROR and above</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Debug Log Filtering for Apex Classes and Apex Triggers](https://help.salesforce.com/s/articleView?id=platform.code_debug_log_classes.htm&release=264.0.0&type=5 "Debug log filtering provides a mechanism for fine-tuning the log verbosity at the trigger and class level.")
- [Set Up Debug Logging](https://help.salesforce.com/s/articleView?id=xcloud.code_add_users_debug_log.htm&type=5&language=en_US)
- [_Salesforce DX Developer Guide_: Generate and View Apex Debug Logs](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_develop_view_apex_debug_logs.htm)
- [_Apex Developer Guide_: Debugging Apex](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_debugging.htm)