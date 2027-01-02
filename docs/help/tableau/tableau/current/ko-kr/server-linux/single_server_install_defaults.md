---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0239a5f9e20d99ceaa9c4f1457ea1ec4db364a8d4accd4b6627bffdb9376133a
title: 초기 노드 설치 기본값
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/single_server_install_defaults.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/single_server_install_defaults.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c312deb7c54e0f13ef7790bd213a69f99e8ca23825450f2c85e68c1dbe5f447d
description: Understand the default process configuration for the initial Tableau Server node.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 초기 노드 설치 기본값

기본적으로 Tableau Server 설치 프로그램은 설치 프로그램에서 감지한 하드웨어를 기반으로 Tableau Server가 실행하는 프로세스 인스턴스의 수를 구성합니다. 기본 구성은 단일 서버 설치와 다중 노드 설치의 초기 서버에 적용됩니다.

각 프로세스에 대해 다음과 같은 규칙을 기반으로 기본 구성을 계산할 수 있습니다. 여기서 “코어 수”는 물리적 프로세서 수를 나타냅니다.

| 프로세스 이름 | 프로세스 수 |
| --- | --- |
| VizQL 서버 | 코어 수를 4로 나눈 값과 같으며 프로세스 인스턴스는 최대 4개입니다. |
| 백그라운더 | 코어 수가 8보다 적지 않은 한 2로 설정됩니다. |
| 캐시 서버 | 코어 수가 8보다 적지 않은 한 2로 설정됩니다. |
| 데이터 서버 | 코어 수가 8보다 적지 않은 한 2로 설정됩니다. |

다른 모든 프로세스 유형의 경우 프로세스 인스턴스 수는 하드웨어에 상관없이 1로 설정됩니다.

다음은 16코어 컴퓨터의 기본 구성에 대한 예입니다.

| 프로세스 이름 | 프로세스 수 |
| --- | --- |
| VizQL 서버 | 4 |
| 응용 프로그램 서버 | 1 |
| 백그라운더 | 2 |
| 캐시 서버 | 2 |
| 데이터 서버 | 2 |
| 파일 저장소 | 1 |
| 데이터 엔진 | 1 |