---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d37587a643666e079d777ea0cd259dc2d909f618e212997035b23c29b679c10
title: Optional Setup Tasks to Integrate Code Analyzer v5 as Test Provider
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_testing_optional_setup_tasks_to_integrate_code_analyzer_v5_as_test_provider.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_testing_optional_setup_tasks_to_integrate_code_analyzer_v5_as_test_provider.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c55898ea1c7cf884297967f6490f8e4318a99be0dc6088349c7dfb0d3586acf
description: Make sure that your code adheres to best practices, and identify issues early in the development process with Salesforce Code Analyzer v5. To add Code Analyzer v5 as a test provider, follow these steps.
products:
  - Salesforce Platform
release: "264"
---
# Optional Setup Tasks to Integrate Code Analyzer v5 as Test Provider

Make sure that your code adheres to best practices, and identify issues early in the development process with Salesforce Code Analyzer v5. To add Code Analyzer v5 as a test provider, follow these steps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Professional</strong> (API access required), <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Choose one of these options based on whether you’re setting up Code Analyzer v5 for a new or existing DevOps Center project.

- **[Configure Code Analyzer v5 as a Test Provider for a New DevOps Center Project](https://help.salesforce.com/s/articleView?id=platform.devops_testing_optional_setup_tasks_to_integrate_code_analyzer_v5_as_test_provider.htm&release=264.0.0&type=5)**  
    Before configuring the pipeline stage environments for your new DevOps Center project, complete these steps if you’re using Salesforce Code Analyzer v5 as your test provider.
- **[Configure Code Analyzer v5 as a Test Provider For Existing DevOps Center Project](https://help.salesforce.com/s/articleView?id=platform.devops_testing_optional_setup_tasks_to_integrate_code_analyzer_v5_as_test_provider.htm&release=264.0.0&type=5)**  
    Sync the Git workflow across branches for existing DevOps Center projects with configured pipeline environments. Complete this optional task only if you're using Salesforce Code Analyzer v5 as your test provider.

## Configure Code Analyzer v5 as a Test Provider for a New DevOps Center Project

Before configuring the pipeline stage environments for your new DevOps Center project, complete these steps if you’re using Salesforce Code Analyzer v5 as your test provider.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Professional</strong> (API access required), <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15267e171">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15267e171 ">To configure Code Analyzer v5 as a test provider:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15267e171 ">DevOps Testing Manager</td>

              </tr>
            </tbody>
          </table>

1. Go to the project repository on GitHub.
2. To sync the Code Analyzer v5 rules, create a file named sync-code-analyzer-tests.yml.
3. Copy the sync-code-analyzer-tests.ymlfile to the .github/workflows/ directory on the main branch.
    
    We recommend that you add this YAML file to the main branch of your project Git repository immediately after you create a new project. This file automatically copies the file to all pipeline stages when you configure your pipeline.
4. Paste the code in the sync-code-analyzer-tests.yml file.
    
    ```
    name: Sync Code Analyzer Tests Workflow
    on: workflow_dispatch
    jobs:
      salesforce-code-analyzer-workflow:
        runs-on: ubuntu-latest
        steps:
          - name: Check out files
            uses: actions/checkout@v4
    
          - name: Install Salesforce CLI
            run: npm install -g @salesforce/cli@latest
    
          - name: Setup Code Analyzer 5
            run: sf plugins install code-analyzer
    
          - name: Get Code Analyzer V5 rules
            id: get-code-analyzer-rules
            run: |
              if [ -f .github/workflows/config/code-analyzer-config.yml ]; then
                echo "Config file exists"
                sf code-analyzer rules --config-file .github/workflows/config/code-analyzer-config.yml --rule-selector=all --output-file ca-v5-rules.json
              else
                echo "Config file does not exist -- Creating default test suites"
                sf code-analyzer rules --output-file ca-v5-rules.json
              fi
    
          - uses: actions/upload-artifact@v4
            with:
              name: code-analyser5-tests
              path: ./ca-v5-rules.json
    ```
5. To run Code Analyzer v5, create a file named code-analyzer-v5.yml.
6. Copy the code-analyzer-v5.yml file to the .github/workflows/ directory on the main branch.
7. Paste the code in the code-analyzer-v5.yml file.
    
    ```
    name: Run Code Analyzer 5 Workflow
    on:
      workflow_dispatch:
        inputs:
          config_branch:
            description: "Config branch"
            required: false
            default: ""
    
    jobs:
      salesforce-code-analyzer-workflow:
        runs-on: ubuntu-latest
        steps:
          - name: Setup Node
            uses: actions/setup-node@v4
            with:
              node-version: ">=20"
    
          - name: Check out files
            uses: actions/checkout@v4
    
          - name: Install Salesforce CLI
            run: npm install -g @salesforce/cli@latest
    
          - name: Setup Code Analyzer 5
            run: sf plugins install code-analyzer@latest
    
          - name: Check config file presence
            id: check-config-file
            run: |
              if [ -f .github/workflows/config/code-analyzer-config.yml ]; then
                echo "config_exists=true" >> $GITHUB_OUTPUT
              else
                echo "config_exists=false" >> $GITHUB_OUTPUT
              fi
    
          - name: Checkout config file from target branch
            if: ${{ inputs.config_branch != '' }}
            run: |
              cd $GITHUB_WORKSPACE
              if [ "${{ steps.check-config.outputs.config_exists }}" == "true" ]; then
                git fetch
                git checkout origin/${{inputs.config_branch}} .github/workflows/config/code-analyzer-config.yml
              fi
    
          - name: Run Code analyzer
            uses: forcedotcom/run-code-analyzer@v2
            with:
              run-arguments: >-
                --workspace . 
                ${{ steps.check-config.outputs.config_exists == 'true' && '--config-file .github/workflows/config/code-analyzer-config.yml' || '' }}
                --output-file results.html
              results-artifact-name: salesforce-code-analyzer-v5-results
    ```
8. \[Optional\] Create a configuration file named code-analyzer-config.yml.
    1. Add the code-analyzer-config.yml file to the .github/workflows/config/directory.
    2. Run the command to retrieve the default configuration file, and copy it to the directory.
        
        ```
        sf code-analyzer config --output-file code-analyzer-config.yml
        ```
    3. Update the default configuration file for a specific pipeline stage as needed. See [Customize the v5 Configuration (Beta)](https://developer.salesforce.com/docs/platform/salesforce-code-analyzer/guide/config-custom.html).

## Configure Code Analyzer v5 as a Test Provider For Existing DevOps Center Project

Sync the Git workflow across branches for existing DevOps Center projects with configured pipeline environments. Complete this optional task only if you're using Salesforce Code Analyzer v5 as your test provider.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Professional</strong> (API access required), <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15267e397">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15267e397 ">To configure Code Analyzer v5 as a test provider:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15267e397 ">DevOps Testing Manager</td>

              </tr>
            </tbody>
          </table>

1. Create a work item in DevOps Center.
2. Go to the project Git repository, and perform these steps on the branch associated with the created work item ID.
    1. To sync the Code Analyzer v5 rules, create a file named sync-code-analyzer-tests.yml.
    2. Copy the sync-code-analyzer-tests.ymlfile to the .github/workflows/ directory on the work item branch.
    3. Paste the code in the sync-code-analyzer-tests.yml file.
        
        `name: Sync Code Analyzer Tests Workflow on: workflow_dispatch jobs:  salesforce-code-analyzer-workflow:    runs-on: ubuntu-latest    steps:      - name: Check out files        uses: actions/checkout@v4        - name: Install Salesforce CLI        run: npm install -g @salesforce/cli@latest        - name: Setup Code Analyzer 5        run: sf plugins install code-analyzer        - name: Get Code Analyzer V5 rules        run: sf code-analyzer rules --config-file .github/workflows/config/code-analyzer-config.yml --rule-selector=all --output-file ca-v5-rules.json        - uses: actions/upload-artifact@v4        with:          name: code-analyzer5-tests          path: ./ca-v5-rules.json`
    4. To run Code Analyzer v5, create a file named code-analyzer-v5.yml.
    5. Copy the code-analyzer-v5.yml file to the .github/workflows/ directory on the work item branch.
    6. Paste the code in the code-analyzer-v5.yml file.
        
        `name: Run Code Analyzer 5 Workflow on:   workflow_dispatch:     inputs:       config_branch:         description: "Config branch"         required: false         default: ""   jobs:   salesforce-code-analyzer-workflow:     runs-on: ubuntu-latest     steps:       - name: Setup Node         uses: actions/setup-node@v4         with:           node-version: ">=20"         - name: Check out files         uses: actions/checkout@v4         - name: Install Salesforce CLI         run: npm install -g @salesforce/cli@latest         - name: Setup Code Analyzer 5         run: sf plugins install code-analyzer@latest         - name: Check config file presence         id: check-config-file         run: |           if [ -f .github/workflows/config/code-analyzer-config.yml ]; then             echo "config_exists=true" >> $GITHUB_OUTPUT           else             echo "config_exists=false" >> $GITHUB_OUTPUT           fi         - name: Checkout config file from target branch         if: ${{ inputs.config_branch != '' }}         run: |           cd $GITHUB_WORKSPACE           if [ "${{ steps.check-config.outputs.config_exists }}" == "true" ]; then             git fetch             git checkout origin/${{inputs.config_branch}} .github/workflows/config/code-analyzer-config.yml           fi         - name: Run Code analyzer         uses: forcedotcom/run-code-analyzer@v2         with:           run-arguments: >-             --workspace .              ${{ steps.check-config.outputs.config_exists == 'true' && '--config-file .github/workflows/config/code-analyzer-config.yml' || '' }}             --output-file results.html           results-artifact-name: salesforce-code-analyzer-v5-results`
3. \[Optiona\] Create a configuration file named code-analyzer-config.yml.
    1. Add the code-analyzer-config.yml file to the .github/workflows/config/directory.
    2. Run the command to retrieve the default configuration file, and copy it to the directory.
        
        `sf code-analyzer config --output-file code-analyzer-config.yml`
    3. Update the default configuration file for a specific pipeline stage as needed. See [Customize the v5 Configuration (Beta)](https://developer.salesforce.com/docs/platform/salesforce-code-analyzer/guide/config-custom.html).
4. Create a change request for the work item in DevOps Center.
5. Promote the work item to production through all the stages. This action copies the files to all pipeline environment branches.