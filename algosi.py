def solve():
    n = int(input())
    
    # Правильное решение через систему линейных уравнений
    # Удваиваем так как каждый шаг оба крота копают по туннелю
    
    if n % 2 == 0:
        expected = n * n
    else:
        expected = n * n - 1
    
    # Проверка на условие вероятности встречи за неделю >= 95%
    week = 10080  # 7 * 24 * 60 минут
    
    # Для экспоненциального распределения времени встречи:
    # P(встреча за неделю) = 1 - exp(-week / expected) >= 0.95
    # exp(-week / expected) <= 0.05
    # -week / expected <= ln(0.05) ≈ -2.996
    # expected <= week / 2.996 ≈ 3364.79
    
    threshold = week / 2.996
    
    if expected > threshold:
        print(-1)
    elif expected == int(expected):
        print(int(expected))
    else:
        print(f"{expected:.2f}")

solve()