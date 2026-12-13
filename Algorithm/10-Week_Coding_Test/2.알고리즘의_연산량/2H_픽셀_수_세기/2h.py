# ------------------------------------------------------------
# Sub    : 픽셀수 세기
# Date   : 2026-12-13
# Tag    : Python, 연산량
# ------------------------------------------------------------
# Approach
# 1) 픽셀 판정 기준
# - 원의 중심을 격자점 (0, 0)에 둔다.
# - 픽셀 [a, a+1] x [b, b+1]에서 원점에 가장 가까운 꼭짓점은 (a, b)이다.
# - 이 꼭짓점이 원 안에 있으면(a^2 + b^2 < R^2) 픽셀 내부가 원과 겹치므로 센다.
#   (네 꼭짓점이 모두 원 안인 경우와, 원이 두 변과 교차하는 경우가 모두 여기에 포함된다.)
# - 부등호는 <를 쓴다. 꼭짓점이 원 위에만 닿으면 겹치는 영역이 없으므로 제외한다.
#
# 2) 짝수/홀수 구분 없음
# - 중심이 격자점이므로 R의 홀짝과 무관하게 같은 식을 쓴다.
#
# 3) 사분면 대칭
# - 네 사분면의 픽셀은 서로 겹치지 않으므로 답 = (1사분면 개수) x 4
# - 1사분면 개수 = #{(a, b) | a >= 0, b >= 0, a^2 + b^2 < R^2}
#
# 4) 열마다 세기 (시간복잡도 O(R))
# - 열 a(0 <= a < R)에서 b >= 0이고 b^2 < R^2 - a^2인 b의 개수는
#   isqrt(R^2 - a^2 - 1) + 1 이다.
# - isqrt는 정수 제곱근이라 부동소수점 오차가 없다.
# ------------------------------------------------------------

import math
import os
import sys


# 📥 Input
def read_lines() -> list[bytes]:
    path = "./input2.txt"
    if os.path.exists(path):
        with open(path, "rb") as f:
            return f.read().splitlines()
    return sys.stdin.buffer.read().splitlines()


def get_input_data() -> tuple:
    lines = read_lines()
    n = int(lines[0])
    radius = list(map(int, lines[1 : 1 + n]))
    return (n, radius)


# ⚙️ Logic
def count_pixels(r: int) -> int:
    r2 = r * r
    quarter = 0
    for a in range(r):
        quarter += math.isqrt(r2 - a * a - 1) + 1
    return 4 * quarter


def solution(data: tuple) -> list:
    _, radius = data
    return [count_pixels(r) for r in radius]


# 📤 Output
def print_result(result) -> None:
    for i, ans in enumerate(result, 1):
        print(f"#{i}")
        print(ans)


# 🚀 Run Program
if __name__ == "__main__":
    data = get_input_data()
    result = solution(data)
    print_result(result)
