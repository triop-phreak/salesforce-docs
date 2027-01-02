---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1892a7c8159f6590e1cb76c304b606420a507907c5c29eb50325e4fa8be52c26
title: Zero Downtime Licensing
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/license_zero_downtime.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/license_zero_downtime.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3fa300f7c7ede244888dca010312408b93e966e769801e60bf0f08d5b9c58c55
description: Apply most Tableau Server licensing changes without restarting using zero downtime licensing.
---
[Skip to main content](#main-content)

# Zero Downtime Licensing

With zero downtime licensing, which was introduced in Tableau Server version 2021.1, you can apply most licensing changes to Tableau Server without needing to restart when license end dates, capacity, or installed features are changed.

## When should you restart Tableau Server?

When you apply a license update that does not require a restart, Tableau Server displays the following message: Updated Licensing details are being applied across Server. However, there are some situations when applying a license update that require you to restart Tableau Server. For example, if you are activating or deactivating a product key that reduces features or changes the allowed data source connections, you'll need to restart Tableau Server after making your changes. When a restart is required, Tableau Server will display the following message: Restart Server to apply updated Licensing details. The following table lists the times when license changes require you to restart Tableau Server.

<table style="width: 100%;" class="simple-table"><colgroup><col> <col></colgroup><tbody><tr><th>License change</th><th>Restart required?</th></tr><tr><td>Extending a license term</td><td>No</td></tr><tr><td>Adding or reducing user license capacity</td><td>No</td></tr><tr><td>Adding core license capacity</td><td>No</td></tr><tr><td>Reducing core license capacity</td><td>Yes</td></tr><tr><td>Adding a <span class="mc-variable Variables.DM_sku variable">Data Management</span> or <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> license</td><td>No</td></tr><tr><td>Removing a <span class="mc-variable Variables.DM_sku variable">Data Management</span> or <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> license</td><td>Yes</td></tr><tr><td>Changing allowed data sources</td><td>Yes</td></tr><tr><td>Expired product key</td><td>Yes</td></tr></tbody></table>