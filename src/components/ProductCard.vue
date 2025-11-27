.card {
  padding: 12px;
  border: 1px solid #eee;
  border-radius: 12px;
  display: flex;
  align-items: stretch;
  transition: transform 220ms ease, box-shadow 220ms ease;
  background: #fff;
  cursor: pointer;
}

.card:hover {
  transform: translateY(-6px) scale(1.02);
  box-shadow: 0 8px 22px rgba(0,0,0,0.08);
}

.content {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
}

h3 {
  margin: 0;
  font-size: 16px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.desc {
  margin: 0;
  font-size: 13px;
  color: #555;
  min-height: 34px;
}

.bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
}

.price {
  font-weight: 700;
}

button {
  padding: 6px 10px;
  border-radius: 8px;
  border: 1px solid #0a6;
  background: transparent;
  cursor: pointer;
  transition: transform 250ms cubic-bezier(0.25, 1.5, 0.5, 1), background 150ms ease;
}

button.clicked {
  transform: scale(1.05);
  background: #0a6;
  color: #fff;
}
