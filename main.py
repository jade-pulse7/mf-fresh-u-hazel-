import os

TEXT = "Pairs traded seats down the line; the last odd letter refused to move."


def write_line(out_dir, text):
    os.makedirs(out_dir, exist_ok=True)
    with open(os.path.join(out_dir, "entry.txt"), "w", encoding="utf-8") as f:
        f.write(text + "\n")


def main():
    write_line(os.environ.get("MAKEFUN_OUTPUT_DIR", "/output"), TEXT)


if __name__ == "__main__":
    main()
