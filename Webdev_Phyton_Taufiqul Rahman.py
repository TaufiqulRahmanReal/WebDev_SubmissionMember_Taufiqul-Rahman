def is_kode_valid(s):
    return s.count("G") == s.count("C") and "DGD" not in s


def main():
    t = int(input())
    for _ in range(t):
        s = input().strip()
        print("VALID" if is_kode_valid(s) else "TIDAK VALID")


if __name__ == "__main__":
    main()
