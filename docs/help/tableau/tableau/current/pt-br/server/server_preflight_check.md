---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fe688dbc816c4cb5a99452c92b221310813a54434c07b71175f06c17efa59611
title: Verificação de simulação do Tableau
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/server_preflight_check.md
canonical_url: https://help.tableau.com/current/server/pt-br/server_preflight_check.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7ea49c5b6a48a2557a4b9a83f42e47702312098bde46ad5a2aa7c996f9afe420
description: Run the Tableau Server pre-flight check before upgrades.
---
[Pular para o conteúdo principal](#main-content)

# Verificação de simulação do Tableau

Introduzida na versão 2020.3.0 do Tableau Server no Windows, a verificação de simulação (PFC) faz verificações básicas das configurações do sistema principal para ajudar a evitar problemas comuns de instalação e atualização.

- Instalação — Durante a instalação do Tableau Server no Windows, uma verificação das permissões no diretório de instalação e no diretório de dados é feita. Se essa verificação determinar que as permissões não são adequadas para que o Tableau Server seja executado com sucesso, a instalação não falhará, mas quaisquer erros serão registrados no registro do Controlador de Administração.
- Atualização — Durante a atualização do Tableau Server no Windows, quando você executa o script `upgrade-tsm.cmd`, são feitas verificações de permissões na instalação e nos diretórios de dados, juntamente com a verificação de disponibilidade das portas necessárias para serviços específicos. Quaisquer problemas de permissões são registrados no `app-upgrade.log`, mas não bloqueiam a atualização. Os conflitos de porta interrompem o processo de atualização antes do início da inicialização, permitindo que você corrija o problema. Como isso acontece _antes_ da inicialização da nova versão, você pode continuar a usar sua versão existente enquanto investiga o problema e, em seguida, reexecutar o script `upgrade-tsm`.

## comandos tsm de verificação de simulação

Dois comandos tsm lhe dão a capacidade de verificar permissões e portas antes de executar uma atualização e corrigir quaisquer problemas:

`[tsm maintenance preflight-check permissions](https://help.tableau.com/current/server/pt-br/cli_maintenance_tsm.htm#tsmmaintenance_preflight_perms)`

`[tsm maintenance preflight-check ports](https://help.tableau.com/current/server/pt-br/cli_maintenance_tsm.htm#tsmmaintenance_preflight_ports)`