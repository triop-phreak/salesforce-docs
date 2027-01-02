---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 68348831df3eda923cbd35d649d364b11041346e9a268d6aeb9d551d027241f5
title: Tableau Server 데이터 사전(작업 그룹 데이터베이스) 정보
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/data_dictionary.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/data_dictionary.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a4ae6197023b8da18d1f95920ff63c990b3492337698dec5297b4e4c6ab677e0
description: Understand the Tableau Server Data Dictionary describing the workgroup PostgreSQL repository database.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server 데이터 사전 정보

Tableau Server 데이터 사전은 Tableau Server 리포지토리의 "작업 그룹" PostgreSQL 데이터베이스에 있는 테이블 및 뷰에 대한 정보를 포함합니다.이 데이터베이스는 Tableau Server에서 사용하는 영구적 저장소를 제공하며 기본적으로 해당 응용 프로그램을 지원하도록 만들어졌습니다.데이터 사전은 데이터베이스에 있는 모든 테이블 및 필드에 대한 완전한 설명은 아니며, 데이터베이스에서 Tableau Server의 사용량과 관련된 정보를 쿼리하려는 고객을 위해 제공됩니다.데이터베이스와 그 콘텐츠는 Tableau Server를 지원하기 위한 것이므로 해당 구조와 콘텐츠가 사전 경고 없이 변경될 수 있습니다.즉, 데이터베이스를 직접 쿼리하여 구축된 모든 사용자 지정 뷰가 중단될 수 있습니다.

> [!IMPORTANT]
> 
> **중요**: 데이터 사전은 **있는 그대로**의 수준으로 지원됩니다.데이터베이스에 쿼리를 작성하거나 손상된 통합 문서를 업데이트하는 등 사전을 기반으로 보고를 작성하는 데 도움이 필요하면 Tableau 커뮤니티 포럼에 참여하십시오.

[데이터 사전을 엽니다](https://tableau.github.io/tableau-data-dictionary/2026.3/data_dictionary.htm "데이터 사전").