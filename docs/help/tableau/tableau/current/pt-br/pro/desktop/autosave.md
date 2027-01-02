---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f33375b8ce0f47e3b1b0cbf4ed2b107cff8611ffc12f0a01ffda267aa4a22629
title: Pastas de trabalho de salvamento automático
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/autosave.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/autosave.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 477f2e148f55399198666daef50ec6fccc6ee85e3848a7cf951b61188198fc29
description: Understand how Autosave preserves edits to a private draft workbook as you work in Tableau Cloud.
products:
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Pastas de trabalho de salvamento automático

No Tableau Cloud, o salvamento automático salva as edições feitas em uma pasta de trabalho nova ou existente enquanto você trabalha.

## Como o Salvamento automático funciona?

Assim que você começar a fazer alterações em uma pasta de trabalho nova ou existente, começaremos a salvar automaticamente as alterações em uma versão de rascunho particular da sua pasta de trabalho. Quando estiver pronto para compartilhar suas alterações com outras pessoas, use Publicar para substituir a última revisão publicada pelo rascunho.

**Observação:** o salvamento automático não salva automaticamente todo tipo de alteração, como tipos específicos de ativos. Nesses casos, você verá uma notificação de que deve Publicar na pasta de trabalho para salvar suas edições.

### Tamanho de arquivo na pasta de trabalho

O salvamento automático está disponível para pastas de trabalho menores que 5 MB. Você deve publicar para salvar manualmente as alterações para arquivos de pasta de trabalho maiores.

### E se vários usuários editarem a mesma pasta de trabalho?

Quando mais de um usuário trabalha na mesma pasta de trabalho, as edições de cada usuário são associadas e salvas em seu próprio rascunho particular. Ao começar a editar uma pasta de trabalho, você receberá uma notificação se a versão em que está trabalhando tiver uma revisão publicada de outro usuário. Você tem a opção de descartar seu rascunho e editar a revisão atual ou retomar a edição de seu rascunho particular.

> [!WARNING]
> 
> **Aviso:** você não receberá uma notificação se outro usuário publicar uma revisão depois que você começar a editar seu rascunho particular. Se outro usuário publicar seu rascunho antes de você publicar sua versão, suas alterações substituirão as dele.

Você pode verificar o histórico de revisões da pasta de trabalho para ver quando a pasta de trabalho foi publicada pela última vez. No histórico de revisões, você pode optar por Visualizar uma revisão ou Restaurar uma revisão anterior. Para obter mais informações, consulte [Trabalhar com revisões de conteúdo](https://help.tableau.com/current/pro/desktop/pt-br/qs_revision_history.htm).

Se você optar por descartar seu rascunho para editar a revisão atual, o rascunho e os arquivos de ativos associados que foram carregados serão excluídos. Para reter ativos e edições feitas em seu rascunho privado, você pode incorporar manualmente as edições de outros usuários ao seu rascunho privado. Em seguida, publique a pasta de trabalho com os dois conjuntos de alterações.

### Requisito de permissões

O salvamento automático está disponível para Creators e Explorers (podem publicar) com recursos de edição da Web no nível da pasta de trabalho. Se um usuário tiver recursos de edição da Web apenas no nível da exibição, o salvamento automático não será ativado.