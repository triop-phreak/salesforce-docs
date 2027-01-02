---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 547fe07583544183fd1d29c0c212a23deba3878677bc0a9d559d717b3fc44fea
title: Tableau 추출 API
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/extracting_TDE_API.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/extracting_TDE_API.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 200e0fcede8b26b7ae81451d12bfa731f43e47704e42ff0fac38591ca232b693
description: Use the Tableau Hyper API to create and modify .hyper extract files programmatically.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Hyper API

Tableau Hyper API를 사용하여 `.hyper` 추출 파일(Tableau 10.5 이상에서 지원됨)을 만들 수 있습니다. Hyper API를 사용하면 이러한 파일에서 데이터의 삽입, 읽기, 업데이트 및 삭제를 수행할 수 있는 응용 프로그램을 작성할 수 있습니다.

- Tableau Hyper API에 대한 자세한 내용은 [Hyper API 설명서](https://help.tableau.com/current/api/hyper_api/en-us/)를 참조하십시오.
- `.hyper` 형식에 대한 자세한 내용은 [.hyper 형식으로 추출 업그레이드](https://help.tableau.com/current/public/desktop/ko-kr/extracting_upgrade.htm)를 참조하십시오.

Tableau 10.5 이상을 사용하는 경우 계속 [추출 API 2.0에서 Hyper API로 업그레이드](https://help.tableau.com/current/api/hyper_api/ko-kr/docs/hyper_api_upgrade.html)를 사용하여 `.hyper` 파일을 만들 수 있습니다. 하지만 Hyper API는 추출 파일로 작업할 수 있는 더 많은 옵션을 제공하고 향상된 성능을 제공합니다.

Hyper API는 Windows, Linux 및 macOS에서 실행되며 C++, Java, Python 및 .NET(C#)을 비롯한 여러 프로그래밍 언어를 지원합니다.