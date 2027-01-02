---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9a225ca6b9d59f3e9849becad3ddf761971c9c6281ee99fb994d267b994eea37
title: .tde에서 .hyper로 추출 업그레이드
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/extracting_upgrade.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/extracting_upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b779758001cc71f0dfda15a4e950be943a80e502ac5ff1a7259afbce6be41280
description: Upgrade extracts from the legacy .tde format to the .hyper format.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# .hyper 형식으로 추출 업그레이드

Tableau 버전 2018에서는 Tableau 추출의 이전 `.tde` 형식을 대체하는 `.hyper` 형식이 도입되었습니다.2018년부터 `.hyper` 형식은 Tableau가 추출을 만드는 데 사용되는 표준 형식이 되었고 이제 대다수의 추출이 `.hyper` 파일입니다.2023년 초부터 Tableau는 Tableau Cloud와 Tableau Public에서 `.tde` 형식에 대한 지원을 중단했습니다.이러한 사용 중단에 대한 자세한 내용은 이 [Tableau 커뮤니티 게시물](https://community.tableau.com/s/feed/0D54T00001BHiGwSAL)을 참조하십시오.

## .tde 파일에 대한 지원 중단

2023년부터 Tableau 추출에 대한 `.tde` 형식이 사용 중단되었습니다.이 형식은 2018년에 `.hyper` 형식으로 바뀌었지만 2023년 3월까지 업로드된 파일에 대해서는 계속 유효합니다.

- 이 변경 사항은 2023년 3월부로 Tableau Cloud 및 Tableau Public에 적용되었습니다.
- Tableau Server 버전 2023.1.0부터는 `.tde` 형식 파일 업로드가 사용되지 않도록 설정됩니다.
- 2024.2는 .tde 기반 통합 문서, 데이터 원본 또는 책갈피를 지원하는 Tableau Desktop의 마지막 버전입니다.버전 2024.3 이상에서는 .hyper 형식만 지원합니다.

## Tableau Desktop을 사용하여 .tde 추출을 수동으로 업그레이드

추출을 로컬로 관리하는 경우 Tableau Desktop을 사용하여 `.tde` 추출을 `.hyper` 추출로 수동으로 업그레이드할 수 있습니다.

**참고:** 이 기능은 Tableau Desktop 버전 2024.2 이하에서만 사용할 수 있습니다.

1. Tableau Desktop에서 `.tde` 추출을 사용하는 통합 문서를 엽니다.
2. 데이터 메뉴에서 추출 데이터 원본을 선택한 다음 추출 > 업그레이드를 선택합니다.
3. 파일 > 저장을 선택합니다. 이렇게 하면 통합 문서가 저장될 뿐만 아니라 추출 업그레이드도 완료됩니다.