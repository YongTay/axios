import React, { useState } from 'react';
import { Settings as SettingsIcon, Plus, Edit2, Trash2, X, Check, Fuel, Car, Database } from 'lucide-react';
import { useStore } from '../store/useStore';
import { FuelPreset, CarPreset } from '../types';

const Settings: React.FC = () => {
  const { fuelPresets, carPresets, addFuelPreset, updateFuelPreset, deleteFuelPreset, addCarPreset, updateCarPreset, deleteCarPreset, clearAllData } = useStore();

  const [activeTab, setActiveTab] = useState<'fuel' | 'car' | 'data'>('fuel');
  const [showAddFuelModal, setShowAddFuelModal] = useState(false);
  const [showAddCarModal, setShowAddCarModal] = useState(false);
  const [editingFuel, setEditingFuel] = useState<FuelPreset | null>(null);
  const [editingCar, setEditingCar] = useState<CarPreset | null>(null);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const [newFuel, setNewFuel] = useState({ name: '', price: 0 });
  const [newCar, setNewCar] = useState({ name: '', consumption: 0 });

  const handleAddFuel = () => {
    if (newFuel.name && newFuel.price > 0) {
      addFuelPreset({
        id: Date.now().toString(),
        name: newFuel.name,
        price: newFuel.price,
      });
      setNewFuel({ name: '', price: 0 });
      setShowAddFuelModal(false);
    }
  };

  const handleUpdateFuel = () => {
    if (editingFuel && editingFuel.name && editingFuel.price > 0) {
      updateFuelPreset(editingFuel.id, editingFuel);
      setEditingFuel(null);
    }
  };

  const handleAddCar = () => {
    if (newCar.name && newCar.consumption > 0) {
      addCarPreset({
        id: Date.now().toString(),
        name: newCar.name,
        consumption: newCar.consumption,
      });
      setNewCar({ name: '', consumption: 0 });
      setShowAddCarModal(false);
    }
  };

  const handleUpdateCar = () => {
    if (editingCar && editingCar.name && editingCar.consumption > 0) {
      updateCarPreset(editingCar.id, editingCar);
      setEditingCar(null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      <div className="max-w-md mx-auto p-4">
        <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
          <SettingsIcon className="w-6 h-6 text-blue-600" />
          设置
        </h2>

        <div className="flex gap-2 mb-4">
          <button
            onClick={() => setActiveTab('fuel')}
            className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all ${
              activeTab === 'fuel'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-white text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Fuel className="w-4 h-4 inline mr-1" />
            油价预设
          </button>
          <button
            onClick={() => setActiveTab('car')}
            className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all ${
              activeTab === 'car'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-white text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Car className="w-4 h-4 inline mr-1" />
            车型预设
          </button>
          <button
            onClick={() => setActiveTab('data')}
            className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all ${
              activeTab === 'data'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-white text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Database className="w-4 h-4 inline mr-1" />
            数据管理
          </button>
        </div>

        {activeTab === 'fuel' && (
          <div className="bg-white rounded-2xl shadow-sm p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-800">油价预设</h3>
              <button
                onClick={() => setShowAddFuelModal(true)}
                className="p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-all"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              {fuelPresets.map((preset) => (
                <div key={preset.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                  {editingFuel?.id === preset.id ? (
                    <div className="flex-1 flex gap-2">
                      <input
                        type="text"
                        value={editingFuel.name}
                        onChange={(e) => setEditingFuel({ ...editingFuel, name: e.target.value })}
                        className="flex-1 px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="名称"
                      />
                      <input
                        type="number"
                        step="0.01"
                        value={editingFuel.price}
                        onChange={(e) => setEditingFuel({ ...editingFuel, price: Number(e.target.value) })}
                        className="w-24 px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="价格"
                      />
                      <button
                        onClick={handleUpdateFuel}
                        className="p-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all"
                      >
                        <Check className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => setEditingFuel(null)}
                        className="p-2 bg-slate-200 text-slate-600 rounded-lg hover:bg-slate-300 transition-all"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  ) : (
                    <>
                      <div>
                        <div className="font-bold text-slate-800">{preset.name}</div>
                        <div className="text-sm text-slate-500">¥{preset.price} 元/升</div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => setEditingFuel(preset)}
                          className="p-2 bg-slate-200 text-slate-600 rounded-lg hover:bg-slate-300 transition-all"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => {
                            if (window.confirm(`确定要删除 "${preset.name}" 吗？`)) {
                              deleteFuelPreset(preset.id);
                            }
                          }}
                          className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-all"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'car' && (
          <div className="bg-white rounded-2xl shadow-sm p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-800">车型预设</h3>
              <button
                onClick={() => setShowAddCarModal(true)}
                className="p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-all"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              {carPresets.map((preset) => (
                <div key={preset.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                  {editingCar?.id === preset.id ? (
                    <div className="flex-1 flex gap-2">
                      <input
                        type="text"
                        value={editingCar.name}
                        onChange={(e) => setEditingCar({ ...editingCar, name: e.target.value })}
                        className="flex-1 px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="车型名称"
                      />
                      <input
                        type="number"
                        step="0.1"
                        value={editingCar.consumption}
                        onChange={(e) => setEditingCar({ ...editingCar, consumption: Number(e.target.value) })}
                        className="w-24 px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="油耗"
                      />
                      <button
                        onClick={handleUpdateCar}
                        className="p-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all"
                      >
                        <Check className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => setEditingCar(null)}
                        className="p-2 bg-slate-200 text-slate-600 rounded-lg hover:bg-slate-300 transition-all"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  ) : (
                    <>
                      <div>
                        <div className="font-bold text-slate-800">{preset.name}</div>
                        <div className="text-sm text-slate-500">{preset.consumption} 升/百公里</div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => setEditingCar(preset)}
                          className="p-2 bg-slate-200 text-slate-600 rounded-lg hover:bg-slate-300 transition-all"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => {
                            if (window.confirm(`确定要删除 "${preset.name}" 吗？`)) {
                              deleteCarPreset(preset.id);
                            }
                          }}
                          className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-all"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'data' && (
          <div className="bg-white rounded-2xl shadow-sm p-4">
            <h3 className="text-lg font-bold text-slate-800 mb-4">数据管理</h3>
            
            <div className="p-4 bg-red-50 rounded-xl">
              <h4 className="font-bold text-red-600 mb-2">危险操作</h4>
              <p className="text-sm text-slate-600 mb-4">
                清除所有数据将删除所有历史记录、自定义油价和车型预设。此操作无法撤销。
              </p>
              <button
                onClick={() => setShowClearConfirm(true)}
                className="w-full py-3 px-4 rounded-xl font-medium bg-red-600 text-white hover:bg-red-700 transition-all flex items-center justify-center gap-2"
              >
                <Trash2 className="w-4 h-4" />
                清除所有数据
              </button>
            </div>

            <div className="mt-6 p-4 bg-slate-50 rounded-xl">
              <h4 className="font-bold text-slate-600 mb-2">关于应用</h4>
              <p className="text-sm text-slate-600">开车费用计算器 v1.0.0</p>
              <p className="text-xs text-slate-500 mt-1">数据仅存储在本地浏览器中</p>
            </div>
          </div>
        )}
      </div>

      {showAddFuelModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl w-full max-w-sm p-6">
            <h3 className="text-lg font-bold text-slate-800 mb-4">添加油价预设</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">名称</label>
                <input
                  type="text"
                  value={newFuel.name}
                  onChange={(e) => setNewFuel({ ...newFuel, name: e.target.value })}
                  placeholder="例如：92号汽油"
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">价格（元/升）</label>
                <input
                  type="number"
                  step="0.01"
                  value={newFuel.price || ''}
                  onChange={(e) => setNewFuel({ ...newFuel, price: Number(e.target.value) })}
                  placeholder="例如：7.5"
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => {
                  setShowAddFuelModal(false);
                  setNewFuel({ name: '', price: 0 });
                }}
                className="flex-1 py-3 px-4 rounded-xl font-medium bg-slate-100 text-slate-600 hover:bg-slate-200 transition-all"
              >
                取消
              </button>
              <button
                onClick={handleAddFuel}
                className="flex-1 py-3 px-4 rounded-xl font-medium bg-blue-600 text-white hover:bg-blue-700 transition-all"
              >
                添加
              </button>
            </div>
          </div>
        </div>
      )}

      {showAddCarModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl w-full max-w-sm p-6">
            <h3 className="text-lg font-bold text-slate-800 mb-4">添加车型预设</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">车型名称</label>
                <input
                  type="text"
                  value={newCar.name}
                  onChange={(e) => setNewCar({ ...newCar, name: e.target.value })}
                  placeholder="例如：本田雅阁"
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">油耗（升/百公里）</label>
                <input
                  type="number"
                  step="0.1"
                  value={newCar.consumption || ''}
                  onChange={(e) => setNewCar({ ...newCar, consumption: Number(e.target.value) })}
                  placeholder="例如：8"
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => {
                  setShowAddCarModal(false);
                  setNewCar({ name: '', consumption: 0 });
                }}
                className="flex-1 py-3 px-4 rounded-xl font-medium bg-slate-100 text-slate-600 hover:bg-slate-200 transition-all"
              >
                取消
              </button>
              <button
                onClick={handleAddCar}
                className="flex-1 py-3 px-4 rounded-xl font-medium bg-blue-600 text-white hover:bg-blue-700 transition-all"
              >
                添加
              </button>
            </div>
          </div>
        </div>
      )}

      {showClearConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl w-full max-w-sm p-6">
            <h3 className="text-lg font-bold text-slate-800 mb-2">确认清除所有数据</h3>
            <p className="text-slate-600 mb-6">
              这将删除所有历史记录、自定义油价和车型预设。此操作无法撤销。
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowClearConfirm(false)}
                className="flex-1 py-3 px-4 rounded-xl font-medium bg-slate-100 text-slate-600 hover:bg-slate-200 transition-all"
              >
                取消
              </button>
              <button
                onClick={() => {
                  clearAllData();
                  setShowClearConfirm(false);
                }}
                className="flex-1 py-3 px-4 rounded-xl font-medium bg-red-600 text-white hover:bg-red-700 transition-all"
              >
                确认清除
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Settings;
