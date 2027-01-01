---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ddb3ce2e0dad05ea995c3893598358e23cbaa67c3c00cdcd981e318e95232897
title: Set Up the Bridget Runner
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_bridget_runner.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_bridget_runner.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 222d87dd0e5be9de1693ac79b580ee85652efe119f4afe2f71bddf1cd32b62af
description: Install the Bridget runner once on a Linux virtual machine so Bridget can reach your target systems. Provision the virtual machine, create runner credentials, load the Docker image, start the runner, and confirm that it is online.
products:
  - Cross Cloud
release: "264"
---
# Set Up the Bridget Runner

Install the Bridget runner once on a Linux virtual machine so Bridget can reach your target systems. Provision the virtual machine, create runner credentials, load the Docker image, start the runner, and confirm that it is online.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d4170e41">License Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d4170e41 ">
              <p>This feature is a workspace that’s external to your Salesforce org and requires
                a Regrello license. </p>
              <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
                executive.</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d4170e75">Role or Access Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4170e75 ">To manage integrations in Regrello:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4170e75 ">Admin role or Integration Admin role</td>

          </tr>
        </tbody>
      </table>

The runner is a Docker container on a virtual machine that you host. Bridget uses the runner to operate browser-based target systems through Playwright and Chromium. Set up the runner once for all Bridget tasks and target systems.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-agentforce_operations-264-0-0-production-enus/5deff087-c30e-4bac-914d-a5e32d5960a8/images/icon_note.png)

Note Salesforce recommends guided help for the runner setup. Contact Salesforce support at [agentsupplychain@salesforce.com](mailto:agentsupplychain@salesforce.com).

## Provision a Virtual Machine for the Bridget Runner

Provision a Linux/amd64 virtual machine that hosts the Bridget runner and can reach Bridget and your target systems.

The runner is a one-time setup for all Bridget tasks and target systems. Size the virtual machine for the number of Bridget tasks that run at the same time. These sizes cover Bridget plus Chromium, the Node runtime, and shared-memory traffic.

1. Provision a virtual machine with a Linux/amd64 operating system.
    
    The virtual machine reaches Bridget and the target systems the runner uses.
2. Allocate memory and CPU for the concurrency you plan to run.
    
      
    | Maximum Concurrency | Memory Limit | CPU |
    | --- | --- | --- |
    | 1–2 | 4 Gi (minimum) | 1 vCPU (minimum) |
    | 4 (default) | 6 Gi | 1–2 vCPU |
    | 8 | 10 Gi | 2–4 vCPU |
3. Install Docker Engine and Docker Compose v2.24.0 or later.
4. Create a folder on the virtual machine for the runner configuration.

## Create Bridget Runner Credentials

Create runner credentials in Bridget and save them in a .env file on the runner virtual machine.

1. Sign in to your Regrello workspace as an Admin or Integration Admin.
2. In the same browser, open https://<your-regrello-workspace-domain>.salesforce.com/ai-integrations/bridget/runners. If you're already in Bridget, select **Runners** in the left sidebar.
3. Select **Connect a runner**.
4. In **Get credentials**, enter a credential name that identifies the runner, and then select **Create credentials**.
5. Select **Copy runner configuration**.
6. On the virtual machine, create a .env file in the runner folder, and then paste the copied lines.
    
    The client secret appears once, for 60 seconds. Select **Show longer** if you need more time. If you lose the secret, create new credentials.

## Load the Bridget Runner Docker Image

Download the Bridget dataplane image and load it into Docker on the runner virtual machine.

1. In Bridget, select **Done** to close the credentials dialog, and then select **Next step** to open **Configure and start**. Expand **Installation instructions** if it's collapsed.
2. Under **Download dataplane image**, load the image on the runner virtual machine.
    
    - Select **Copy curl command**. Paste and run the command in a terminal on the runner virtual machine. The command downloads the archive and loads it into Docker. If the link expires, select **Copy curl command** again to get a fresh command.
    - Select **Download image**. Download the .tar.gz archive, transfer it to the runner virtual machine, and then run the load command from the folder that contains the archive. Use the filename Bridget downloaded if it differs from the example.
    
    ```
    docker load --input dataplane-0.10.2-linux-amd64.tar.gz
    ```

## Start the Bridget Runner

Save a Docker Compose file next to the runner credentials and start the Bridget runner.

1. Save the following as docker-compose.yml in the same folder as .env.
    
    This example uses image version 0.10.2. If you downloaded a different version, use the image name and tag that `docker load` reports in the `image` field.
    
    ```
    services:
      dataplane:
        image: registry.gitlab.com/regrello/ai-integrations-dataplane:0.10.2
        platform: linux/amd64
        restart: unless-stopped
        stop_grace_period: 60s
        user: "65532:65532"
        read_only: true
        cap_drop:
          - ALL
        security_opt:
          - no-new-privileges:true
        shm_size: "2g"
        tmpfs:
          - /tmp:size=2g
        env_file:
          - path: .env
            required: false
        environment:
          - API_BASE_URL
          - OAUTH_CLIENT_ID
          - OAUTH_CLIENT_SECRET
          - CLIENT_FEATURE_ID
          - CLIENT_TENANT_ID
          - REGRELLO_API_BASE_URL
          - WORKSPACE_UUID
          - MAX_CONCURRENCY
          - LOG_LEVEL
          - LOG_FORWARD_ENABLED
          - LOG_DEV_ONLY_UNSANITIZED_FIELDS_ENABLED
          - IGNORE_HTTPS_ERRORS
          - GRACEFUL_SHUTDOWN_TIMEOUT_S
          - WORKER_ID
          - ACTION_AUDIT_QUEUE_MAX_SIZE
          - ACTION_AUDIT_EVENT_MAX_BYTES
          - ACTION_AUDIT_QUEUE_MAX_BYTES
          - ACTION_AUDIT_QUEUE_WAIT_TIMEOUT_MS
          - ACTION_AUDIT_DELIVERY_BUDGET_MS
          - BROWSER_PREFLIGHT_URLS
          - STARTUP_CHECK_TIMEOUT_MS
          - HEALTH_PORT
          - TEMP_DIR
          - DISABLE_DEV_SHM_USAGE
          - HOME=/tmp/home/node
        logging:
          driver: json-file
          options:
            max-size: "50m"
            max-file: "5"
    ```
    
    `stop_grace_period` allows 30 seconds for sessions to end and 30 seconds to close the browser and send final logs. If you raise `GRACEFUL_SHUTDOWN_TIMEOUT_S`, increase `stop_grace_period` by the same amount.
2. With Docker running, open a terminal in that folder and start the runner.
    
    ```
    docker compose up -d
    ```

## Check the Bridget Runner Connection

Confirm that the Bridget runner appears in Bridget with an Online status.

1. Return to **Connect a runner** in Bridget, and then select **Check connection**.
    
    It can take up to 15 minutes for the runner to appear in Bridget. Select **Refresh** if the runner hasn't appeared yet.
2. Find your runner in the list, confirm that its status is **Online**, and then select **Done**.
    
    If the runner still doesn't appear, run `docker compose logs --tail=100 dataplane` from the setup folder to check for startup errors.