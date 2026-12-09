# 도토리 키재기

import os
import sys

if os.path.exists("./input_test.txt"):
    sys.stdin = open("./input_test.txt", "r", encoding="utf-8")  # noqa: SIM115

input = sys.stdin.readline
sys.setrecursionlimit(10**6)


# 📥 Input
def get_input_data() -> tuple:
    n = int(input())
    heights = [int(w) for w in input().split()]
    months = [int(w) for w in input().split()]
    m = int(input())
    return (n, heights, months, m)


# ⚙️ Logic
def solution(data: tuple):
    n, heights, months, m = data
    maxheight = -1

    for i in range(n):
        if m == months[i]:
            maxheight = heights[i]

    return maxheight


# 📤 Output
def print_result(result) -> None:
    print(result)


# 🚀 Run Program
if __name__ == "__main__":
    data = get_input_data()
    result = solution(data)
    print_result(result)
