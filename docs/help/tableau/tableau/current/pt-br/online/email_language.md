---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a5ea13c349ebbdaeceda8c6cdb0bd01271c6beaca030678f9919332435fbcd22
title: Definir o idioma dos e-mails de convite
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/email_language.md
canonical_url: https://help.tableau.com/current/online/pt-br/email_language.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b5cc9a5bc8aa84b128aec37d62a5250b05c5ab123b27ceb4d8e9d971098356ef
description: Set the default language for invitation emails.
---
[Pular para o conteúdo principal](#main-content)

# Definir o idioma dos e-mails de convite

É possível definir o idioma padrão para e-mails de convite do site, também chamados de notificações de boas-vindas, enviados a novos usuários ao adicioná-los ao seu site do Tableau Cloud ou ao locatário do Tableau Cloud Manager (TCM).Defina um único idioma para notificações por e-mail de convite ou defina um idioma por usuário por meio da API REST do Tableau ou da API REST do TCM.

## Método 1: configurar o idioma padrão no nível do site (somente Tableau Cloud)

A configuração Idioma do e-mail no nível do site fornece um idioma previsível para cada notificação por e-mail de convite do site.As novas notificações por e-mail de convite usam o idioma padrão para qualquer usuário que não tenha um idioma individual configurado (todos os novos usuários).Se nenhum idioma padrão for definido, a notificação por e-mail de convite do usuário será enviada em inglês (EUA).

1. Entre no [Tableau Cloud](https://online.tableau.com/) como um administrador de site.
2. No painel de navegação esquerdo, acesse Configurações e role até Idioma do e-mail.
3. No menu suspenso Idioma, selecione o idioma que deseja usar para notificações por e-mail de convite do site.
4. Clique em Salvar.

## Método 2: configurar o idioma para o usuário

Este método por usuário permite configurar o idioma para usuários individuais, como membros de uma equipe regional.Se nenhum idioma for definido para o usuário, a notificação de convite por e-mail do usuário será enviada em inglês (EUA).

### Tableau Cloud

Como administrador de site, você pode usar a API REST do Tableau para definir o idioma de um usuário específico.Um idioma configurado dessa maneira substitui a configuração de Idioma do e-mail no nível do site para a notificação de convite por e-mail desse usuário.

Para obter mais informações, consulte os métodos [Adicionar usuário ao site](https://help.tableau.com/current/api/rest_api/pt-br/REST/rest_api_ref_users_and_groups.htm#add_user_to_site) e [Atualizar usuário](https://help.tableau.com/current/api/rest_api/pt-br/REST/rest_api_ref_users_and_groups.htm#update_user).

### Tableau Cloud Manager (TCM)

Como administrador de nuvem, você pode usar a API REST do TCM para definir o idioma de um usuário específico no locatário e no site.Definir o idioma do usuário do TCM (administrador de nuvem) define o idioma da notificação por e-mail de convite no nível do locatário.Definir o idioma para um usuário do site também define o idioma da notificação de convite por e-mail no nível do site e substitui a configuração padrão de Idioma do e-mail no nível do site que possa estar definida.

Para obter mais informações, consulte os métodos [Adicionar usuário do locatário](https://help.tableau.com/current/api/cloud-manager/pt-br/reference/index.html#tag/User-Methods/operation/createUserWithMultiRole) e [Atualizar usuário do locatário](https://help.tableau.com/current/api/cloud-manager/pt-br/reference/index.html#tag/User-Methods/operation/modifyUserWithMultiRole).