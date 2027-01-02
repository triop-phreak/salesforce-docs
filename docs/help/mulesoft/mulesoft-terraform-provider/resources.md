---
product: MuleSoft Terraform Provider
---

# Resources

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The MuleSoft Terraform provider includes resources for managing infrastructure, API management,
security, governance, and AI-related components across the MuleSoft Platform.

## CloudHub 2.0 Resources

Use these resources to manage CloudHub 2.0 infrastructure and networking components.

- [`anypoint_private_space_config`](cloudhub2-resources#anypoint_private_space_config)

- [`anypoint_private_space_association`](cloudhub2-resources#anypoint_private_space_association)

- [`anypoint_private_space_upgrade`](cloudhub2-resources#anypoint_private_space_upgrade)

- [`anypoint_privatespace_advanced_config`](cloudhub2-resources#anypoint_privatespace_advanced_config)

- [`anypoint_tls_context`](cloudhub2-resources#anypoint_tls_context)

- [`anypoint_vpn_connection`](cloudhub2-resources#anypoint_vpn_connection)

- [`anypoint_transit_gateway_connection`](cloudhub2-resources#anypoint_transit_gateway_connection)

Data sources:

- [`anypoint_transit_gateway_connection`](cloudhub2-resources#anypoint_transit_gateway_connection-data-source)

- [`anypoint_transit_gateway_connections`](cloudhub2-resources#anypoint_transit_gateway_connections-data-source)

- [`anypoint_private_spaces`](cloudhub2-resources#anypoint_private_spaces-data-source)

## Managed Omni Gateway Resources

Use these resources to manage Managed Omni Gateway instances in CloudHub 2.0.

- [`anypoint_managed_omni_gateway`](managed-gateway-resources#anypoint_managed_omni_gateway)

Data sources:

- [`anypoint_managed_omni_gateway`](managed-gateway-resources#anypoint_managed_omni_gateway-data-source)

- [`anypoint_managed_omni_gateways`](managed-gateway-resources#anypoint_managed_omni_gateways-data-source)

## Self-Managed Gateway Resources

Use these resources to manage self-managed (connected-mode) Flex Gateway registrations.

- [`anypoint_self_managed_gateway`](self-managed-gateway-resources#anypoint_self_managed_gateway)

Data sources:

- [`anypoint_self_managed_gateway`](self-managed-gateway-resources#anypoint_self_managed_gateway-data-source)

- [`anypoint_self_managed_gateways`](self-managed-gateway-resources#anypoint_self_managed_gateways-data-source)

## Access Management Resources

Use these resources to manage Access Management configuration.

- [`anypoint_connected_app`](access-management-resources#anypoint_connected_app)

- [`anypoint_connected_app_scopes`](access-management-resources#anypoint_connected_app_scopes)
  _(deprecated)_

- [`anypoint_environment`](access-management-resources#anypoint_environment)

- [`anypoint_organization`](access-management-resources#anypoint_organization)

- [`anypoint_role`](access-management-resources#anypoint_role)

- [`anypoint_team`](access-management-resources#anypoint_team)

Data sources:

- [`anypoint_available_permissions`](access-management-resources#anypoint_available_permissions-data-source)

- [`anypoint_available_scopes`](access-management-resources#anypoint_available_scopes-data-source)

- [`anypoint_connected_app`](access-management-resources#anypoint_connected_app-data-source)

- [`anypoint_connected_apps`](access-management-resources#anypoint_connected_apps-data-source)

- [`anypoint_role`](access-management-resources#anypoint_role-data-source)

- [`anypoint_roles`](access-management-resources#anypoint_roles-data-source)

- [`anypoint_team`](access-management-resources#anypoint_team-data-source)

- [`anypoint_teams`](access-management-resources#anypoint_teams-data-source)

- [`anypoint_users`](access-management-resources#anypoint_users-data-source)

## Secrets Manager Resources

Use these resources to manage Secrets Manager configuration.

- [`anypoint_secret_group`](secret-manager-resources#anypoint_secret_group)

- [`anypoint_secret_group_certificate`](secret-manager-resources#anypoint_secret_group_certificate)

- [`anypoint_secret_group_certificate_pinset`](secret-manager-resources#anypoint_secret_group_certificate_pinset)

- [`anypoint_secret_group_keystore`](secret-manager-resources#anypoint_secret_group_keystore)

- [`anypoint_secret_group_shared_secret`](secret-manager-resources#anypoint_secret_group_shared_secret)

- [`anypoint_secret_group_tls_context`](secret-manager-resources#anypoint_secret_group_tls_context)

- [`anypoint_secret_group_truststore`](secret-manager-resources#anypoint_secret_group_truststore)

## API Manager Resources

Use these resources to manage APIs and API configuration in API Manager.

- [`anypoint_api_instance`](api-manager-resources#anypoint_api_instance)

- [`anypoint_api_instance_sla_tier`](api-manager-resources#anypoint_api_instance_sla_tier)

## Exchange Resources

Use these resources to manage Anypoint Exchange assets.

- [`anypoint_exchange_asset`](exchange-resources#anypoint_exchange_asset)

Data sources:

- [`anypoint_exchange_asset`](exchange-resources#anypoint_exchange_asset-data-source)

- [`anypoint_exchange_assets`](exchange-resources#anypoint_exchange_assets-data-source)

## MCP and AI Agent Resources

Use these resources to manage MCP servers, MCP bridges, and AI agent resources.

- [`anypoint_mcp_server`](mcp-resources#anypoint_mcp_server)

- [`anypoint_agent_instance`](mcp-resources#anypoint_agent_instance)

- [`anypoint_mcp_bridge`](mcp-resources#anypoint_mcp_bridge)

Data sources:

- [`anypoint_mcp_bridge`](mcp-resources#anypoint_mcp_bridge-data-source)

- [`anypoint_mcp_bridges`](mcp-resources#anypoint_mcp_bridges-data-source)

- [`anypoint_mcp_tools`](mcp-resources#anypoint_mcp_tools-data-source)

## API, MCP, and A2A Policy Resources

Use these resources to apply policies declaratively to APIs, MCP servers, gateways, and AI agent
resources.

- [`anypoint_api_policy`](api-manager-resources#anypoint_api_policy)

- [`anypoint_api_policy_a2a_agent_card`](a2a-resources#anypoint_api_policy_a2a_agent_card)

- [`anypoint_api_policy_a2a_pii_detector`](a2a-resources#anypoint_api_policy_a2a_pii_detector)

- [`anypoint_api_policy_a2a_prompt_decorator`](a2a-resources#anypoint_api_policy_a2a_prompt_decorator)

- [`anypoint_api_policy_a2a_schema_validation`](a2a-resources#anypoint_api_policy_a2a_schema_validation)

- [`anypoint_api_policy_a2a_token_rate_limit`](a2a-resources#anypoint_api_policy_a2a_token_rate_limit)

- [`anypoint_api_policy_body_transformation`](a2a-resources#anypoint_api_policy_body_transformation)

- [`anypoint_api_policy_circuit_breaker`](a2a-resources#anypoint_api_policy_circuit_breaker)

- [`anypoint_api_policy_access_block`](a2a-resources#anypoint_api_policy_access_block)

- [`anypoint_api_policy_client_id_enforcement`](a2a-resources#anypoint_api_policy_client_id_enforcement)

- [`anypoint_api_policy_cors`](a2a-resources#anypoint_api_policy_cors)

- [`anypoint_api_policy_credential_injection_basic_auth`](a2a-resources#anypoint_api_policy_credential_injection_basic_auth)

- [`anypoint_api_policy_credential_injection_oauth2`](a2a-resources#anypoint_api_policy_credential_injection_oauth2)

- [`anypoint_api_policy_credential_injection_oauth2_obo`](a2a-resources#anypoint_api_policy_credential_injection_oauth2_obo)

- [`anypoint_api_policy_dataweave_request_filter`](a2a-resources#anypoint_api_policy_dataweave_request_filter)

- [`anypoint_api_policy_dataweave_body_transformation`](a2a-resources#anypoint_api_policy_dataweave_body_transformation)

- [`anypoint_api_policy_dataweave_headers_transformation`](a2a-resources#anypoint_api_policy_dataweave_headers_transformation)

- [`anypoint_api_policy_external_oauth2_access_token_enforcement`](a2a-resources#anypoint_api_policy_external_oauth2_access_token_enforcement)

- [`anypoint_api_policy_header_injection`](a2a-resources#anypoint_api_policy_header_injection)

- [`anypoint_api_policy_header_removal`](a2a-resources#anypoint_api_policy_header_removal)

- [`anypoint_api_policy_header_transformation`](a2a-resources#anypoint_api_policy_header_transformation)

- [`anypoint_api_policy_health_check`](a2a-resources#anypoint_api_policy_health_check)

- [`anypoint_api_policy_http_basic_authentication`](a2a-resources#anypoint_api_policy_http_basic_authentication)

- [`anypoint_api_policy_http_caching`](a2a-resources#anypoint_api_policy_http_caching)

- [`anypoint_api_policy_idle_timeout`](a2a-resources#anypoint_api_policy_idle_timeout)

- [`anypoint_api_policy_intask_authentication_policy`](a2a-resources#anypoint_api_policy_intask_authentication_policy)

- [`anypoint_api_policy_intask_authorization_code_policy`](a2a-resources#anypoint_api_policy_intask_authorization_code_policy)

- [`anypoint_api_policy_ip_allowlist`](a2a-resources#anypoint_api_policy_ip_allowlist)

- [`anypoint_api_policy_ip_blocklist`](a2a-resources#anypoint_api_policy_ip_blocklist)

- [`anypoint_api_policy_injection_protection`](a2a-resources#anypoint_api_policy_injection_protection)

- [`anypoint_api_policy_json_threat_protection`](a2a-resources#anypoint_api_policy_json_threat_protection)

- [`anypoint_api_policy_jwt_validation`](a2a-resources#anypoint_api_policy_jwt_validation)

- [`anypoint_api_policy_ldap_authentication`](a2a-resources#anypoint_api_policy_ldap_authentication)

- [`anypoint_api_policy_bedrock_llm_provider_policy`](a2a-resources#anypoint_api_policy_bedrock_llm_provider_policy)

- [`anypoint_api_policy_gemini_llm_provider_policy`](a2a-resources#anypoint_api_policy_gemini_llm_provider_policy)

- [`anypoint_api_policy_gemini_transcoding_policy`](a2a-resources#anypoint_api_policy_gemini_transcoding_policy)

- [`anypoint_api_policy_llm_gw_core_policy`](a2a-resources#anypoint_api_policy_llm_gw_core_policy)

- [`anypoint_api_policy_llm_proxy_core`](a2a-resources#anypoint_api_policy_llm_proxy_core)

- [`anypoint_api_policy_llm_proxy_core_policy`](a2a-resources#anypoint_api_policy_llm_proxy_core_policy)

- [`anypoint_api_policy_mcp_access_control`](a2a-resources#anypoint_api_policy_mcp_access_control)

- [`anypoint_api_policy_mcp_global_access_policy`](a2a-resources#anypoint_api_policy_mcp_global_access_policy)

- [`anypoint_api_policy_mcp_pii_detector`](a2a-resources#anypoint_api_policy_mcp_pii_detector)

- [`anypoint_api_policy_mcp_schema_validation`](a2a-resources#anypoint_api_policy_mcp_schema_validation)

- [`anypoint_api_policy_mcp_support`](a2a-resources#anypoint_api_policy_mcp_support)

- [`anypoint_api_policy_mcp_tool_mapping`](a2a-resources#anypoint_api_policy_mcp_tool_mapping)

- [`anypoint_api_policy_mcp_transcoding_router`](a2a-resources#anypoint_api_policy_mcp_transcoding_router)

- [`anypoint_api_policy_message_logging`](a2a-resources#anypoint_api_policy_message_logging)

- [`anypoint_api_policy_message_logging_outbound`](a2a-resources#anypoint_api_policy_message_logging_outbound)

- [`anypoint_api_policy_model_based_routing`](a2a-resources#anypoint_api_policy_model_based_routing)

- [`anypoint_api_policy_agent_connection_telemetry`](a2a-resources#anypoint_api_policy_agent_connection_telemetry)

- [`anypoint_api_policy_native_aws_lambda`](a2a-resources#anypoint_api_policy_native_aws_lambda)

- [`anypoint_api_policy_native_ext_authz`](a2a-resources#anypoint_api_policy_native_ext_authz)

- [`anypoint_api_policy_native_ext_proc`](a2a-resources#anypoint_api_policy_native_ext_proc)

- [`anypoint_api_policy_oauth2_token_introspection`](a2a-resources#anypoint_api_policy_oauth2_token_introspection)

- [`anypoint_api_policy_openai_transcoding_policy`](a2a-resources#anypoint_api_policy_openai_transcoding_policy)

- [`anypoint_api_policy_semantic_prompt_guard_policy_openai`](a2a-resources#anypoint_api_policy_semantic_prompt_guard_policy_openai)

- [`anypoint_api_policy_semantic_routing_policy_huggingface`](a2a-resources#anypoint_api_policy_semantic_routing_policy_huggingface)

- [`anypoint_api_policy_rate_limiting`](a2a-resources#anypoint_api_policy_rate_limiting)

- [`anypoint_api_policy_rate_limiting_sla_based`](a2a-resources#anypoint_api_policy_rate_limiting_sla_based)

- [`anypoint_api_policy_response_timeout`](a2a-resources#anypoint_api_policy_response_timeout)

- [`anypoint_api_policy_script_evaluation_transformation`](a2a-resources#anypoint_api_policy_script_evaluation_transformation)

- [`anypoint_api_policy_sse_logging`](a2a-resources#anypoint_api_policy_sse_logging)

- [`anypoint_api_policy_spec_validation`](a2a-resources#anypoint_api_policy_spec_validation)

- [`anypoint_api_policy_spike_control`](a2a-resources#anypoint_api_policy_spike_control)

- [`anypoint_api_policy_stream_idle_timeout`](a2a-resources#anypoint_api_policy_stream_idle_timeout)

- [`anypoint_api_policy_tracing`](a2a-resources#anypoint_api_policy_tracing)

- [`anypoint_api_policy_xml_threat_protection`](a2a-resources#anypoint_api_policy_xml_threat_protection)

For the complete list of supported policy resources, see the
[Terraform Registry resources documentation](https://registry.terraform.io/providers/mulesoft/anypoint/latest/docs/resources).

## See Also

- [MuleSoft Terraform Provider](./)

- [Install and Configure the Terraform Provider](install-configure)

- [How the Provider Works](how-provider-works)
